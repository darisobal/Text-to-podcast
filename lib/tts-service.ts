import OpenAI from 'openai'
import fs from 'fs-extra'
import path from 'path'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function generateSpeech(text: string, outputDir: string): Promise<string> {
  try {
    const response = await openai.audio.speech.create({
      model: 'tts-1',
      voice: 'alloy', // Options: alloy, echo, fable, onyx, nova, shimmer
      input: text,
      response_format: 'mp3',
    })

    const audioBuffer = Buffer.from(await response.arrayBuffer())
    const audioPath = path.join(outputDir, 'narration.mp3')
    
    await fs.writeFile(audioPath, audioBuffer)
    
    return audioPath
  } catch (error) {
    console.error('Error generating speech:', error)
    throw new Error('Failed to generate speech from text')
  }
}
