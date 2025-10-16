# Text to Podcast - AI Video Generator

A complete React web application that converts article links into AI-generated videos with voice narration. The app automatically extracts article content, generates AI summaries, creates natural voice narration, and assembles everything into an engaging video.

## Features

- **Article Extraction**: Automatically extracts content from any article URL
- **AI Summarization**: Uses OpenAI GPT-4 to create engaging video scripts
- **Text-to-Speech**: Generates natural human-like voice narration using OpenAI TTS
- **Image Generation**: Creates relevant slide images using DALL-E 3
- **Video Assembly**: Combines audio and images into a final MP4 video using FFmpeg
- **Clean UI**: Modern, responsive interface built with React and Tailwind CSS

## Prerequisites

Before running this application, make sure you have:

1. **Node.js** (v18 or higher)
2. **FFmpeg** installed on your system
3. **OpenAI API Key** with access to:
   - GPT-4 (for content summarization)
   - DALL-E 3 (for image generation)
   - TTS API (for text-to-speech)

### Installing FFmpeg

**macOS:**
```bash
brew install ffmpeg
```

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install ffmpeg
```

**Windows:**
Download from [https://ffmpeg.org/download.html](https://ffmpeg.org/download.html)

## Setup Instructions

1. **Clone or download the project**
   ```bash
   cd "Text to podcast"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Copy `env.example` to `.env.local`
   - Add your OpenAI API key:
   ```bash
   cp env.example .env.local
   ```
   
   Edit `.env.local` and add your OpenAI API key:
   ```
   OPENAI_API_KEY=your_actual_openai_api_key_here
   ```

4. **Create necessary directories**
   ```bash
   mkdir -p public/videos
   mkdir -p temp
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

1. **Enter Article URL**: Paste any article link (blog post, news article, etc.)
2. **Click "Watch Video"**: The app will automatically:
   - Extract the article content
   - Generate an AI summary optimized for video narration
   - Create natural voice narration
   - Generate relevant slide images
   - Assemble everything into a final video
3. **View & Download**: Watch the generated video and download it if desired

## API Endpoints

- `POST /api/process-article` - Main endpoint that processes article URLs and generates videos

## Project Structure

```
├── app/
│   ├── api/process-article/route.ts    # Main API endpoint
│   ├── globals.css                     # Global styles
│   ├── layout.tsx                      # App layout
│   └── page.tsx                        # Main page component
├── components/
│   ├── ArticleProcessor.tsx            # Article input and processing UI
│   └── VideoPlayer.tsx                 # Video display component
├── lib/
│   ├── article-extractor.ts            # Web scraping utility
│   ├── image-generator.ts              # DALL-E 3 integration
│   ├── openai-service.ts               # OpenAI API integration
│   ├── tts-service.ts                  # Text-to-speech service
│   ├── utils.ts                        # Utility functions
│   └── video-assembler.ts              # FFmpeg video creation
├── public/videos/                      # Generated videos storage
└── temp/                               # Temporary files during processing
```

## Configuration

### OpenAI Models Used
- **GPT-4**: For content summarization and script generation
- **DALL-E 3**: For generating slide images
- **TTS-1**: For text-to-speech conversion

### Video Settings
- **Resolution**: 1920x1080 (Full HD)
- **Frame Rate**: 30 FPS
- **Format**: MP4 with H.264 video and AAC audio
- **Duration**: Automatically matches audio length

## Troubleshooting

### Common Issues

1. **FFmpeg not found**
   - Make sure FFmpeg is installed and available in your PATH
   - Test with: `ffmpeg -version`

2. **OpenAI API errors**
   - Verify your API key is correct
   - Check you have sufficient credits
   - Ensure you have access to GPT-4, DALL-E 3, and TTS APIs

3. **Video generation fails**
   - Check console logs for specific error messages
   - Ensure temp directory has write permissions
   - Verify image generation is working

4. **Article extraction fails**
   - Some websites may block automated requests
   - Try with different article URLs
   - Check if the URL is accessible

### Performance Notes

- Processing time varies based on article length and complexity
- Typical processing time: 2-5 minutes
- Large articles may take longer to process
- Generated videos are stored in `public/videos/` directory

## Development

To run in development mode:
```bash
npm run dev
```

To build for production:
```bash
npm run build
npm start
```

## License

This project is for educational and personal use. Make sure to comply with OpenAI's usage policies and terms of service.

## Contributing

Feel free to submit issues and enhancement requests!
