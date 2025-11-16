import fs from "fs";
import OpenAI from "openai";

// Initialize OpenAI client
const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

/**
 * Generate transcript with timestamps using Whisper API
 */
async function generateTranscript(audioFile: string) {
    try {
        console.log(`🎙️  Transcribing ${audioFile}...`);

        // Call Whisper API with verbose JSON format to get timestamps
        const transcription = await client.audio.transcriptions.create({
            file: fs.createReadStream(audioFile),
            model: "whisper-1",
            response_format: "verbose_json",
            timestamp_granularities: ["segment"],
        });

        // Format the transcript as a clean array with start, end, and text
        const transcript =
            (transcription as any).segments?.map((segment: any) => ({
                start: segment.start,
                end: segment.end,
                text: segment.text.trim(),
            })) || [];

        // Generate output filename
        const transcriptFileName = audioFile.replace(/\.(mp3|wav|m4a)$/i, "_transcript.json");

        // Save as JSON
        fs.writeFileSync(transcriptFileName, JSON.stringify(transcript, null, 2));

        console.log(`✅ Transcript saved to ${transcriptFileName}`);
        console.log(`📊 Total segments: ${transcript.length}`);

        return transcript;
    } catch (error) {
        console.error("❌ Failed to generate transcript:", error instanceof Error ? error.message : error);
        throw error;
    }
}

/**
 * Main function
 */
async function main() {
    // Get audio file from command line arguments
    const args = process.argv.slice(2);

    if (args.length === 0) {
        console.error(`❌ Please provide an audio file as an argument.

Usage:
  npm start -- <audio-file>

Example:
  npm start -- podcast_episode.mp3
`);
        process.exit(1);
    }

    const audioFile = args[0];

    // Check if file exists
    if (!fs.existsSync(audioFile)) {
        console.error(`❌ File not found: ${audioFile}`);
        process.exit(1);
    }

    // Generate transcript
    await generateTranscript(audioFile);

    console.log("\n✨ Done!");
}

// Run the main function
main().catch((error) => {
    console.error("❌ Error:", error.message);
    process.exit(1);
});
