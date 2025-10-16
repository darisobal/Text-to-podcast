# Text to Podcast - Setup Instructions

## 🎉 Project Complete!

Your AI-powered video generator is ready! This application converts any article URL into an engaging video with AI-generated voice narration.

## 🚀 Quick Start

1. **Install FFmpeg** (Required for video processing):
   ```bash
   # macOS
   brew install ffmpeg
   
   # Ubuntu/Debian
   sudo apt install ffmpeg
   
   # Windows: Download from https://ffmpeg.org/download.html
   ```

2. **Set up your OpenAI API key**:
   ```bash
   # Edit .env.local and add your API key
   OPENAI_API_KEY=your_actual_openai_api_key_here
   ```

3. **Start the application**:
   ```bash
   npm run dev
   ```

4. **Open your browser** to [http://localhost:3000](http://localhost:3000)

## ✨ Features Implemented

### Frontend (React + Tailwind CSS)
- ✅ Clean, responsive UI with gradient background
- ✅ Article URL input with validation
- ✅ "Watch Video" button with loading states
- ✅ Progress indicators for each processing step
- ✅ Video player with download functionality
- ✅ Error handling and user feedback
- ✅ Dark mode support

### Backend (Next.js API Routes)
- ✅ Article content extraction using regex patterns
- ✅ OpenAI GPT-4 integration for content summarization
- ✅ OpenAI TTS for natural voice generation
- ✅ DALL-E 3 integration for slide image generation
- ✅ FFmpeg video assembly with transitions
- ✅ File management and cleanup
- ✅ Comprehensive error handling

### AI Services
- ✅ **Content Extraction**: Automatically scrapes article content
- ✅ **AI Summarization**: Creates engaging video scripts
- ✅ **Text-to-Speech**: Generates natural human-like narration
- ✅ **Image Generation**: Creates relevant slide images
- ✅ **Video Assembly**: Combines audio and images into final video

## 🛠️ Technical Stack

- **Frontend**: React 18, Next.js 14, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Node.js
- **AI Services**: OpenAI (GPT-4, DALL-E 3, TTS)
- **Video Processing**: FFmpeg
- **File Management**: fs-extra, uuid

## 📁 Project Structure

```
├── app/
│   ├── api/process-article/route.ts    # Main processing endpoint
│   ├── globals.css                     # Global styles
│   ├── layout.tsx                      # App layout with error boundary
│   └── page.tsx                        # Main page component
├── components/
│   ├── ArticleProcessor.tsx            # Article input and processing UI
│   ├── VideoPlayer.tsx                 # Video display component
│   └── ErrorBoundary.tsx               # Error handling component
├── lib/
│   ├── article-extractor.ts            # Web scraping utility
│   ├── image-generator.ts              # DALL-E 3 integration
│   ├── simple-image-generator.ts       # Fallback image generator
│   ├── openai-service.ts               # OpenAI API integration
│   ├── tts-service.ts                  # Text-to-speech service
│   ├── utils.ts                        # Utility functions
│   └── video-assembler.ts              # FFmpeg video creation
├── public/videos/                      # Generated videos storage
└── temp/                               # Temporary files during processing
```

## 🎯 How It Works

1. **User Input**: Paste any article URL
2. **Content Extraction**: App scrapes and extracts article text
3. **AI Summarization**: GPT-4 creates an engaging video script
4. **Voice Generation**: OpenAI TTS converts script to natural speech
5. **Image Creation**: DALL-E 3 generates relevant slide images
6. **Video Assembly**: FFmpeg combines audio and images into final video
7. **Delivery**: User can watch and download the generated video

## 🔧 Configuration

### Environment Variables
```bash
OPENAI_API_KEY=your_openai_api_key_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Video Settings
- **Resolution**: 1920x1080 (Full HD)
- **Frame Rate**: 30 FPS
- **Format**: MP4 with H.264 video and AAC audio
- **Duration**: Automatically matches audio length

## 🚨 Important Notes

1. **OpenAI API Requirements**:
   - You need access to GPT-4, DALL-E 3, and TTS APIs
   - Ensure you have sufficient API credits
   - Processing time varies (2-5 minutes typically)

2. **FFmpeg Installation**:
   - Required for video processing
   - Must be available in your system PATH
   - Test with: `ffmpeg -version`

3. **File Storage**:
   - Generated videos are stored in `public/videos/`
   - Temporary files are cleaned up automatically
   - Ensure sufficient disk space for processing

## 🐛 Troubleshooting

### Common Issues

1. **"FFmpeg not found"**
   - Install FFmpeg and ensure it's in your PATH
   - Test with: `ffmpeg -version`

2. **"OpenAI API error"**
   - Verify your API key is correct
   - Check you have sufficient credits
   - Ensure access to required APIs

3. **"Video generation fails"**
   - Check console logs for specific errors
   - Ensure temp directory has write permissions
   - Try with a different article URL

4. **"Article extraction fails"**
   - Some websites may block automated requests
   - Try with different article URLs
   - Check if the URL is accessible

## 🎨 Customization

### UI Customization
- Modify `app/globals.css` for global styles
- Update `components/` for UI changes
- Customize colors in `tailwind.config.js`

### AI Behavior
- Adjust prompts in `lib/openai-service.ts`
- Modify image generation in `lib/image-generator.ts`
- Change TTS settings in `lib/tts-service.ts`

### Video Settings
- Update video parameters in `lib/video-assembler.ts`
- Modify resolution, frame rate, or format
- Add custom transitions or effects

## 🚀 Production Deployment

1. **Build the application**:
   ```bash
   npm run build
   ```

2. **Start production server**:
   ```bash
   npm start
   ```

3. **Environment setup**:
   - Set production environment variables
   - Configure proper file storage
   - Set up monitoring and logging

## 📝 License

This project is for educational and personal use. Ensure compliance with OpenAI's usage policies and terms of service.

---

**🎉 Congratulations! Your AI video generator is ready to use!**

Simply run `npm run dev` and start converting articles into engaging videos with AI-powered narration.
