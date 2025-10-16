import { NextRequest, NextResponse } from 'next/server'
import { extractArticleContent } from '@/lib/article-extractor'
import { generateSummary } from '@/lib/openai-service'
import { generateSpeech } from '@/lib/tts-service'
import { generateSimpleImages } from '@/lib/simple-image-generator'
import { createSimpleVideo } from '@/lib/video-assembler'
import { v4 as uuidv4 } from 'uuid'
import path from 'path'
import fs from 'fs-extra'

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json()

    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 })
    }

    // Create a unique session ID for this request
    const sessionId = uuidv4()
    const tempDir = path.join(process.cwd(), 'temp', sessionId)
    await fs.ensureDir(tempDir)

    try {
      // Step 1: Extract article content
      console.log('Extracting article content...')
      const articleContent = await extractArticleContent(url)
      
      if (!articleContent || articleContent.length < 100) {
        throw new Error('Could not extract sufficient content from the article')
      }

      // Step 2: Generate AI summary
      console.log('Generating AI summary...')
      const summary = await generateSummary(articleContent)
      
      // Step 3: Generate speech
      console.log('Generating speech...')
      const audioPath = await generateSpeech(summary, tempDir)
      
      // Step 4: Generate images
      console.log('Generating images...')
      const imagePaths = await generateSimpleImages(summary, tempDir)
      
      // Step 5: Create video
      console.log('Creating video...')
      const videoPath = await createSimpleVideo(audioPath, imagePaths, tempDir)
      
      // Step 6: Move video to public directory and return URL
      const publicVideoPath = path.join(process.cwd(), 'public', 'videos', `${sessionId}.mp4`)
      await fs.ensureDir(path.dirname(publicVideoPath))
      await fs.move(videoPath, publicVideoPath)
      
      const videoUrl = `/videos/${sessionId}.mp4`
      
      // Clean up temp directory
      await fs.remove(tempDir)
      
      return NextResponse.json({ 
        success: true, 
        videoUrl,
        summary: summary.substring(0, 200) + '...' // Return first 200 chars for preview
      })

    } catch (error) {
      // Clean up temp directory on error
      await fs.remove(tempDir).catch(console.error)
      throw error
    }

  } catch (error) {
    console.error('Error processing article:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to process article' },
      { status: 500 }
    )
  }
}
