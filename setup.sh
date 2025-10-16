#!/bin/bash

echo "Setting up Text to Podcast application..."

# Create necessary directories
echo "Creating directories..."
mkdir -p public/videos
mkdir -p temp

# Set permissions
chmod 755 public/videos
chmod 755 temp

echo "Directories created successfully!"

# Check if FFmpeg is installed
if command -v ffmpeg &> /dev/null; then
    echo "✅ FFmpeg is installed"
    ffmpeg -version | head -1
else
    echo "❌ FFmpeg is not installed"
    echo "Please install FFmpeg:"
    echo "  macOS: brew install ffmpeg"
    echo "  Ubuntu: sudo apt install ffmpeg"
    echo "  Windows: Download from https://ffmpeg.org/download.html"
fi

# Check if .env.local exists
if [ -f ".env.local" ]; then
    echo "✅ Environment file exists"
else
    echo "⚠️  Environment file not found"
    echo "Please copy env.example to .env.local and add your OpenAI API key"
fi

echo "Setup complete! Run 'npm run dev' to start the application."
