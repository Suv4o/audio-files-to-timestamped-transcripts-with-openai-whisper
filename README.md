# Audio Files to Timestamped Transcripts with OpenAI Whisper

A simple TypeScript tool that converts audio files into timestamped transcripts using OpenAI's Whisper API. The tool processes audio files and generates JSON output with start times, end times, and text for each segment.

## Features

-   🎙️ Transcribe audio files (MP3, WAV, M4A) using OpenAI Whisper API
-   ⏱️ Generate timestamped segments with start and end times
-   📄 Export transcripts as clean, formatted JSON
-   🚀 Simple command-line interface

## Prerequisites

-   Node.js (v24.4.1 or higher recommended)
-   An OpenAI API key

## Installation

1. Clone or download this project

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the project root and add your OpenAI API key:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

## Usage

Run the tool with an audio file as an argument:

```bash
npm start -- path/to/your/audio-file.mp3
```

### Examples

```bash
# Transcribe an MP3 file
npm start -- podcast_episode.mp3

# Transcribe a WAV file
npm start -- interview.wav

# Transcribe an M4A file
npm start -- recording.m4a
```

## Output

The tool will generate a JSON file with the same name as your audio file, suffixed with `_transcript.json`.

For example, if you transcribe `podcast_episode.mp3`, you'll get `podcast_episode_transcript.json`.

### Output Format

The JSON file contains an array of segments, each with:

-   `start`: Start time in seconds
-   `end`: End time in seconds
-   `text`: Transcribed text for that segment

Example output:

```json
[
    {
        "start": 0.0,
        "end": 4.5,
        "text": "Welcome to the podcast."
    },
    {
        "start": 4.5,
        "end": 10.2,
        "text": "Today we're discussing TypeScript and AI."
    }
]
```

## Supported Audio Formats

-   MP3
-   WAV
-   M4A

## Error Handling

The tool will display helpful error messages if:

-   No audio file is provided
-   The specified file doesn't exist
-   There's an issue with the OpenAI API

## Dependencies

-   `openai` - OpenAI API client
-   `tsx` - TypeScript execution engine
-   `@types/node` - TypeScript type definitions for Node.js

## How It Works

1. The tool reads the audio file from your local filesystem
2. Sends it to OpenAI's Whisper API with `verbose_json` response format
3. Receives detailed transcription with timestamp segments
4. Formats the data into a clean array structure
5. Saves the result as a JSON file

## License

ISC
