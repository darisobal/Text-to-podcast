import fs from 'fs-extra'
import path from 'path'
import { exec } from 'child_process'
import { promisify } from 'util'

const execAsync = promisify(exec)

export async function generateSimpleImages(script: string, outputDir: string): Promise<string[]> {
  try {
    // Split the script into segments for different slides
    const segments = splitScriptIntoSegments(script)
    const imagePaths: string[] = []

    for (let i = 0; i < segments.length; i++) {
      const imagePath = path.join(outputDir, `slide_${i + 1}.png`)
      
      // Create a simple colored rectangle as a placeholder
      // This would be replaced with actual image generation in production
      await createPlaceholderImage(imagePath, i + 1)
      
      imagePaths.push(imagePath)
    }

    return imagePaths
  } catch (error) {
    console.error('Error generating simple images:', error)
    throw new Error('Failed to generate images for video')
  }
}

function splitScriptIntoSegments(script: string): string[] {
  // Split the script into logical segments
  const sentences = script.split(/[.!?]+/).filter(s => s.trim().length > 10)
  
  // Group sentences into segments (3-4 sentences per segment)
  const segments: string[] = []
  const sentencesPerSegment = Math.ceil(sentences.length / 4) // Aim for 4 slides max
  
  for (let i = 0; i < sentences.length; i += sentencesPerSegment) {
    const segment = sentences.slice(i, i + sentencesPerSegment).join('. ').trim()
    if (segment) {
      segments.push(segment + '.')
    }
  }
  
  // Ensure we have at least 2 segments
  if (segments.length < 2) {
    const midPoint = Math.floor(script.length / 2)
    const firstHalf = script.substring(0, midPoint)
    const secondHalf = script.substring(midPoint)
    return [firstHalf, secondHalf]
  }
  
  return segments.slice(0, 4) // Limit to 4 slides max
}

async function createPlaceholderImage(imagePath: string, slideNumber: number): Promise<void> {
  try {
    // Create a simple PNG image using ImageMagick or a fallback method
    const colors = ['#1e40af', '#059669', '#dc2626', '#7c3aed', '#ea580c']
    const color = colors[(slideNumber - 1) % colors.length]
    
    // Try to use ImageMagick if available
    try {
      const command = `convert -size 1920x1080 xc:"${color}" -pointsize 48 -fill white -gravity center -annotate +0-20 "Slide ${slideNumber}" -pointsize 24 -fill "#e5e7eb" -gravity center -annotate +0+20 "AI Generated Content" "${imagePath}"`
      await execAsync(command)
      return
    } catch (error) {
      console.log('ImageMagick not available, using fallback method')
    }
    
    // Fallback: Create a simple colored rectangle using FFmpeg
    try {
      const command = `ffmpeg -f lavfi -i color=c=${color.replace('#', '')}:size=1920x1080:duration=1 -frames:v 1 -y "${imagePath}"`
      await execAsync(command)
      return
    } catch (error) {
      console.log('FFmpeg fallback failed, creating minimal PNG')
    }
    
    // Final fallback: Create a minimal PNG file
    // This creates a very basic 1x1 pixel PNG that FFmpeg can work with
    const minimalPng = Buffer.from([
      0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A, // PNG signature
      0x00, 0x00, 0x00, 0x0D, 0x49, 0x48, 0x44, 0x52, // IHDR chunk
      0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01, // 1x1 dimensions
      0x08, 0x02, 0x00, 0x00, 0x00, 0x90, 0x77, 0x53, // bit depth, color type, etc.
      0xDE, 0x00, 0x00, 0x00, 0x0C, 0x49, 0x44, 0x41, // IDAT chunk
      0x54, 0x08, 0x99, 0x01, 0x01, 0x00, 0x00, 0x00, // compressed data
      0xFF, 0xFF, 0x00, 0x00, 0x00, 0x02, 0x00, 0x01, // end of data
      0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4E, 0x44, // IEND chunk
      0xAE, 0x42, 0x60, 0x82
    ])
    
    await fs.writeFile(imagePath, minimalPng)
  } catch (error) {
    console.error('Error creating placeholder image:', error)
    throw error
  }
}
