import ffmpeg from 'fluent-ffmpeg'
import fs from 'fs-extra'
import path from 'path'

export async function createVideo(
  audioPath: string, 
  imagePaths: string[], 
  outputDir: string
): Promise<string> {
  return new Promise((resolve, reject) => {
    try {
      const outputPath = path.join(outputDir, 'final_video.mp4')
      
      // Get audio duration first
      ffmpeg.ffprobe(audioPath, (err, metadata) => {
        if (err) {
          reject(new Error(`Failed to get audio metadata: ${err.message}`))
          return
        }

        const audioDuration = metadata.format.duration || 0
        const imageDuration = audioDuration / imagePaths.length

        // Create a complex filter for slideshow with transitions
        const filterComplex = createFilterComplex(imagePaths, imageDuration)
        
        const command = ffmpeg()
        
        // Add input files
        imagePaths.forEach(imagePath => {
          command.input(imagePath)
        })
        command.input(audioPath)

        command
          .complexFilter(filterComplex)
          .outputOptions([
            '-c:v libx264',
            '-c:a aac',
            '-pix_fmt yuv420p',
            '-r 30',
            '-shortest'
          ])
          .output(outputPath)
          .on('start', (commandLine) => {
            console.log('FFmpeg process started:', commandLine)
          })
          .on('progress', (progress) => {
            console.log(`Processing: ${progress.percent}% done`)
          })
          .on('end', () => {
            console.log('Video creation completed')
            resolve(outputPath)
          })
          .on('error', (err) => {
            console.error('FFmpeg error:', err)
            reject(new Error(`Video creation failed: ${err.message}`))
          })
          .run()
      })
    } catch (error) {
      reject(error)
    }
  })
}

function createFilterComplex(imagePaths: string[], imageDuration: number): string[] {
  const filters: string[] = []
  
  if (imagePaths.length === 1) {
    // Single image - just scale and loop
    filters.push(
      `[0:v]scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,setsar=1,loop=loop=-1:size=1:start=0[v0]`
    )
  } else {
    // Multiple images with transitions
    imagePaths.forEach((_, index) => {
      const inputIndex = index
      const outputLabel = `v${index}`
      
      // Scale and pad each image
      filters.push(
        `[${inputIndex}:v]scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,setsar=1[${outputLabel}]`
      )
    })

    // Create transitions between images
    for (let i = 0; i < imagePaths.length - 1; i++) {
      const currentLabel = `v${i}`
      const nextLabel = `v${i + 1}`
      const transitionLabel = `t${i}`
      
      // Crossfade transition
      filters.push(
        `[${currentLabel}][${nextLabel}]xfade=transition=fade:duration=0.5:offset=${imageDuration * (i + 1) - 0.5}[${transitionLabel}]`
      )
    }

    // Chain all transitions
    let lastLabel = `v0`
    for (let i = 0; i < imagePaths.length - 1; i++) {
      const transitionLabel = `t${i}`
      lastLabel = transitionLabel
    }
    
    // Final output label
    filters.push(`[${lastLabel}]format=yuv420p[video]`)
  }

  return filters
}

// Alternative simpler approach for basic slideshow
export async function createSimpleVideo(
  audioPath: string, 
  imagePaths: string[], 
  outputDir: string
): Promise<string> {
  return new Promise((resolve, reject) => {
    const outputPath = path.join(outputDir, 'simple_video.mp4')
    
    // Get audio duration
    ffmpeg.ffprobe(audioPath, (err, metadata) => {
      if (err) {
        reject(new Error(`Failed to get audio metadata: ${err.message}`))
        return
      }

      const audioDuration = metadata.format.duration || 0
      const imageDuration = audioDuration / imagePaths.length

      const command = ffmpeg()
      
      // Add first image as input with loop option
      command.input(imagePaths[0])
        .inputOptions(['-loop 1', `-t ${audioDuration}`])
      
      // Add audio
      command.input(audioPath)

      command
        .outputOptions([
          '-c:v libx264',
          '-c:a aac',
          '-pix_fmt yuv420p',
          '-r 30',
          '-shortest',
          '-vf scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2'
        ])
        .output(outputPath)
        .on('start', (commandLine) => {
          console.log('FFmpeg process started:', commandLine)
        })
        .on('progress', (progress) => {
          console.log(`Processing: ${progress.percent}% done`)
        })
        .on('end', () => {
          console.log('Simple video creation completed')
          resolve(outputPath)
        })
        .on('error', (err) => {
          console.error('FFmpeg error:', err)
          reject(new Error(`Simple video creation failed: ${err.message}`))
        })
        .run()
    })
  })
}
