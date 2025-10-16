import OpenAI from 'openai'
import fs from 'fs-extra'
import path from 'path'
import axios from 'axios'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function generateImages(script: string, outputDir: string): Promise<string[]> {
  try {
    // Split the script into segments for different slides
    const segments = splitScriptIntoSegments(script)
    const imagePaths: string[] = []

    for (let i = 0; i < segments.length; i++) {
      const segment = segments[i]
      const prompt = createImagePrompt(segment, i + 1, segments.length)
      
      try {
        const response = await openai.images.generate({
          model: 'dall-e-3',
          prompt: prompt,
          size: '1024x1024',
          quality: 'standard',
          n: 1,
        })

        const imageUrl = response.data?.[0]?.url
        if (!imageUrl) {
          throw new Error('No image URL returned from DALL-E')
        }

        // Download the image
        const imageResponse = await axios.get(imageUrl, { responseType: 'arraybuffer' })
        const imagePath = path.join(outputDir, `slide_${i + 1}.png`)
        
        await fs.writeFile(imagePath, imageResponse.data)
        imagePaths.push(imagePath)

        // Add a small delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 1000))
      } catch (error) {
        console.error(`Error generating image ${i + 1}:`, error)
        // Create a placeholder image if generation fails
        const placeholderPath = await createPlaceholderImage(outputDir, i + 1)
        imagePaths.push(placeholderPath)
      }
    }

    return imagePaths
  } catch (error) {
    console.error('Error generating images:', error)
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

function createImagePrompt(segment: string, slideNumber: number, totalSlides: number): string {
  // Extract key concepts from the segment
  const keywords = extractKeywords(segment)
  
  return `Create a professional, clean, and visually appealing image for a video slide. 
  This is slide ${slideNumber} of ${totalSlides} in an educational video.
  
  Content context: ${segment.substring(0, 200)}...
  
  Key concepts: ${keywords.join(', ')}
  
  Style requirements:
  - Clean, modern design
  - Professional color scheme (blues, whites, grays)
  - Minimal text overlay
  - Suitable for educational content
  - High contrast and readable
  - Abstract or conceptual representation of the content
  - No faces or people
  - Focus on ideas, concepts, or data visualization
  
  The image should be suitable for a video background and help illustrate the key points being discussed.`
}

function extractKeywords(text: string): string[] {
  // Simple keyword extraction
  const words = text.toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter(word => word.length > 3)
    .filter(word => !['this', 'that', 'with', 'from', 'they', 'have', 'been', 'were', 'said', 'each', 'which', 'their', 'time', 'will', 'about', 'there', 'could', 'other', 'after', 'first', 'well', 'also', 'new', 'want', 'because', 'any', 'these', 'give', 'day', 'most', 'us'].includes(word))
  
  // Get unique words and return top 5
  const uniqueWords = Array.from(new Set(words))
  return uniqueWords.slice(0, 5)
}

async function createPlaceholderImage(outputDir: string, slideNumber: number): Promise<string> {
  // Create a simple placeholder image using a solid color
  const imagePath = path.join(outputDir, `slide_${slideNumber}.png`)
  
  // For now, we'll create a simple text file as placeholder
  // In a real implementation, you might use a library like canvas or sharp
  const placeholderContent = `Placeholder image for slide ${slideNumber}`
  await fs.writeFile(imagePath.replace('.png', '.txt'), placeholderContent)
  
  return imagePath
}
