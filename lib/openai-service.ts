import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function generateSummary(articleContent: string): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: `You are a professional content creator who specializes in creating engaging video scripts. 
          Your task is to transform the given article into a clear, engaging, and spoken-friendly script that will be used for a video narration.
          
          Requirements:
          - Create a script that sounds natural when spoken aloud
          - Break the content into logical segments (3-5 main points)
          - Use conversational language and smooth transitions
          - Keep it engaging and informative
          - Aim for 2-3 minutes of speaking time (approximately 300-500 words)
          - Include natural pauses and flow
          - Make it suitable for an educational/explainer video format
          
          Format the output as a clean script without any markdown formatting or special characters.`
        },
        {
          role: 'user',
          content: `Please create a video script from this article content:\n\n${articleContent}`
        }
      ],
      max_tokens: 1000,
      temperature: 0.7,
    })

    const summary = response.choices[0]?.message?.content
    if (!summary) {
      throw new Error('Failed to generate summary from OpenAI')
    }

    return summary.trim()
  } catch (error) {
    console.error('Error generating summary:', error)
    throw new Error('Failed to generate AI summary')
  }
}
