import axios from 'axios'

export async function extractArticleContent(url: string): Promise<string> {
  try {
    // Try multiple user agents and headers to bypass bot detection
    const userAgents = [
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.1 Safari/605.1.15',
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:120.0) Gecko/20100101 Firefox/120.0'
    ]

    let response
    let lastError

    // Try with different user agents
    for (const userAgent of userAgents) {
      try {
        response = await axios.get(url, {
          headers: {
            'User-Agent': userAgent,
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
            'Accept-Language': 'en-US,en;q=0.5',
            'Accept-Encoding': 'gzip, deflate, br',
            'DNT': '1',
            'Connection': 'keep-alive',
            'Upgrade-Insecure-Requests': '1',
            'Sec-Fetch-Dest': 'document',
            'Sec-Fetch-Mode': 'navigate',
            'Sec-Fetch-Site': 'none',
            'Cache-Control': 'max-age=0'
          },
          timeout: 15000,
          maxRedirects: 5,
          validateStatus: (status) => status < 500 // Accept redirects and client errors
        })
        break // Success, exit the loop
      } catch (error) {
        lastError = error
        console.log(`Failed with user agent: ${userAgent.substring(0, 50)}...`)
        continue
      }
    }

    if (!response) {
      throw lastError || new Error('All user agents failed')
    }

    const html = response.data
    
    // Enhanced content extraction with more patterns
    let content = html
    
    // Remove unwanted elements more thoroughly
    const unwantedPatterns = [
      /<script[^>]*>[\s\S]*?<\/script>/gi,
      /<style[^>]*>[\s\S]*?<\/style>/gi,
      /<nav[^>]*>[\s\S]*?<\/nav>/gi,
      /<header[^>]*>[\s\S]*?<\/header>/gi,
      /<footer[^>]*>[\s\S]*?<\/footer>/gi,
      /<aside[^>]*>[\s\S]*?<\/aside>/gi,
      /<div[^>]*class="[^"]*ad[^"]*"[^>]*>[\s\S]*?<\/div>/gi,
      /<div[^>]*class="[^"]*sidebar[^"]*"[^>]*>[\s\S]*?<\/div>/gi,
      /<div[^>]*class="[^"]*menu[^"]*"[^>]*>[\s\S]*?<\/div>/gi,
      /<div[^>]*class="[^"]*navigation[^"]*"[^>]*>[\s\S]*?<\/div>/gi,
      /<div[^>]*class="[^"]*comment[^"]*"[^>]*>[\s\S]*?<\/div>/gi,
      /<div[^>]*class="[^"]*social[^"]*"[^>]*>[\s\S]*?<\/div>/gi,
      /<div[^>]*class="[^"]*share[^"]*"[^>]*>[\s\S]*?<\/div>/gi,
      /<div[^>]*class="[^"]*related[^"]*"[^>]*>[\s\S]*?<\/div>/gi,
      /<div[^>]*class="[^"]*recommended[^"]*"[^>]*>[\s\S]*?<\/div>/gi,
      /<div[^>]*id="[^"]*ad[^"]*"[^>]*>[\s\S]*?<\/div>/gi,
      /<div[^>]*id="[^"]*sidebar[^"]*"[^>]*>[\s\S]*?<\/div>/gi,
      /<div[^>]*id="[^"]*menu[^"]*"[^>]*>[\s\S]*?<\/div>/gi,
      /<div[^>]*id="[^"]*navigation[^"]*"[^>]*>[\s\S]*?<\/div>/gi,
      /<div[^>]*id="[^"]*comment[^"]*"[^>]*>[\s\S]*?<\/div>/gi,
      /<div[^>]*id="[^"]*social[^"]*"[^>]*>[\s\S]*?<\/div>/gi,
      /<div[^>]*id="[^"]*share[^"]*"[^>]*>[\s\S]*?<\/div>/gi,
      /<div[^>]*id="[^"]*related[^"]*"[^>]*>[\s\S]*?<\/div>/gi,
      /<div[^>]*id="[^"]*recommended[^"]*"[^>]*>[\s\S]*?<\/div>/gi
    ]

    for (const pattern of unwantedPatterns) {
      content = content.replace(pattern, '')
    }
    
    // Enhanced article patterns for better content extraction
    const articlePatterns = [
      // Standard HTML5 semantic elements
      /<article[^>]*>([\s\S]*?)<\/article>/gi,
      /<main[^>]*>([\s\S]*?)<\/main>/gi,
      
      // Common CMS patterns
      /<div[^>]*class="[^"]*article-content[^"]*"[^>]*>([\s\S]*?)<\/div>/gi,
      /<div[^>]*class="[^"]*post-content[^"]*"[^>]*>([\s\S]*?)<\/div>/gi,
      /<div[^>]*class="[^"]*entry-content[^"]*"[^>]*>([\s\S]*?)<\/div>/gi,
      /<div[^>]*class="[^"]*content[^"]*"[^>]*>([\s\S]*?)<\/div>/gi,
      /<div[^>]*class="[^"]*main-content[^"]*"[^>]*>([\s\S]*?)<\/div>/gi,
      /<div[^>]*class="[^"]*story-content[^"]*"[^>]*>([\s\S]*?)<\/div>/gi,
      /<div[^>]*class="[^"]*article-body[^"]*"[^>]*>([\s\S]*?)<\/div>/gi,
      /<div[^>]*class="[^"]*post-body[^"]*"[^>]*>([\s\S]*?)<\/div>/gi,
      /<div[^>]*class="[^"]*entry-body[^"]*"[^>]*>([\s\S]*?)<\/div>/gi,
      
      // ID-based patterns
      /<div[^>]*id="[^"]*article-content[^"]*"[^>]*>([\s\S]*?)<\/div>/gi,
      /<div[^>]*id="[^"]*post-content[^"]*"[^>]*>([\s\S]*?)<\/div>/gi,
      /<div[^>]*id="[^"]*entry-content[^"]*"[^>]*>([\s\S]*?)<\/div>/gi,
      /<div[^>]*id="[^"]*content[^"]*"[^>]*>([\s\S]*?)<\/div>/gi,
      /<div[^>]*id="[^"]*main-content[^"]*"[^>]*>([\s\S]*?)<\/div>/gi,
      /<div[^>]*id="[^"]*story-content[^"]*"[^>]*>([\s\S]*?)<\/div>/gi,
      /<div[^>]*id="[^"]*article-body[^"]*"[^>]*>([\s\S]*?)<\/div>/gi,
      /<div[^>]*id="[^"]*post-body[^"]*"[^>]*>([\s\S]*?)<\/div>/gi,
      /<div[^>]*id="[^"]*entry-body[^"]*"[^>]*>([\s\S]*?)<\/div>/gi,
      
      // Role-based patterns
      /<div[^>]*role="main"[^>]*>([\s\S]*?)<\/div>/gi,
      /<div[^>]*role="article"[^>]*>([\s\S]*?)<\/div>/gi,
      
      // Generic content containers
      /<div[^>]*class="[^"]*text[^"]*"[^>]*>([\s\S]*?)<\/div>/gi,
      /<div[^>]*class="[^"]*body[^"]*"[^>]*>([\s\S]*?)<\/div>/gi,
      /<div[^>]*class="[^"]*story[^"]*"[^>]*>([\s\S]*?)<\/div>/gi,
      /<div[^>]*class="[^"]*article[^"]*"[^>]*>([\s\S]*?)<\/div>/gi,
      /<div[^>]*class="[^"]*post[^"]*"[^>]*>([\s\S]*?)<\/div>/gi,
      /<div[^>]*class="[^"]*entry[^"]*"[^>]*>([\s\S]*?)<\/div>/gi
    ]
    
    let extractedContent = ''
    let bestMatch = ''
    let bestLength = 0
    
    // Try all patterns and find the best match
    for (const pattern of articlePatterns) {
      const matches = content.match(pattern)
      if (matches && matches.length > 0) {
        const combinedContent = matches.join(' ')
        if (combinedContent.length > bestLength) {
          bestMatch = combinedContent
          bestLength = combinedContent.length
        }
      }
    }
    
    extractedContent = bestMatch
    
    // If no specific content found, try to get all paragraph text
    if (!extractedContent || extractedContent.length < 200) {
      const paragraphMatches = content.match(/<p[^>]*>([\s\S]*?)<\/p>/gi)
      if (paragraphMatches) {
        extractedContent = paragraphMatches.join(' ')
      }
    }
    
    // If still no content, try to get text from divs with substantial content
    if (!extractedContent || extractedContent.length < 200) {
      const divMatches = content.match(/<div[^>]*>([\s\S]*?)<\/div>/gi)
      if (divMatches) {
        // Filter divs that likely contain article content
        const contentDivs = divMatches.filter(div => {
          const textLength = div.replace(/<[^>]*>/g, '').trim().length
          return textLength > 100 // Only divs with substantial text
        })
        if (contentDivs.length > 0) {
          extractedContent = contentDivs.join(' ')
        }
      }
    }
    
    // If still no content, get all text from body
    if (!extractedContent || extractedContent.length < 200) {
      const bodyMatch = content.match(/<body[^>]*>([\s\S]*?)<\/body>/gi)
      if (bodyMatch) {
        extractedContent = bodyMatch.join(' ')
      }
    }
    
    // Remove HTML tags and clean up
    let textContent = extractedContent
      .replace(/<[^>]*>/g, ' ') // Remove HTML tags
      .replace(/&nbsp;/g, ' ') // Replace HTML entities
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&apos;/g, "'")
      .replace(/&hellip;/g, '...')
      .replace(/&mdash;/g, '—')
      .replace(/&ndash;/g, '–')
      .replace(/&copy;/g, '©')
      .replace(/&reg;/g, '®')
      .replace(/&trade;/g, '™')
      .replace(/\s+/g, ' ') // Replace multiple whitespace with single space
      .replace(/\n\s*\n/g, '\n') // Remove empty lines
      .trim()
    
    // Additional cleanup
    textContent = textContent
      .replace(/^\s*[^\w\s]*\s*/g, '') // Remove leading non-word characters
      .replace(/\s*[^\w\s]*\s*$/g, '') // Remove trailing non-word characters
      .replace(/\s+/g, ' ') // Normalize whitespace again
      .trim()
    
    if (!textContent || textContent.length < 100) {
      // Fallback: try to extract any text content from the page
      const fallbackContent = html
        .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
        .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
        .replace(/<[^>]*>/g, ' ')
        .replace(/&[^;]+;/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
      
      if (fallbackContent.length > 100) {
        return fallbackContent
      }
      
      throw new Error('Could not extract meaningful content from the URL')
    }
    
    // Limit content length to prevent issues with very long articles
    if (textContent.length > 10000) {
      textContent = textContent.substring(0, 10000) + '...'
    }
    
    return textContent
  } catch (error) {
    console.error('Error extracting article content:', error)
    throw new Error('Failed to extract content from the provided URL')
  }
}
