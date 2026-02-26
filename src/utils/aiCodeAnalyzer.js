import { analyzeCodeWithAI, generateMermaidWithAI } from '../services/aiService'

export async function analyzeCodePureAI(code, language) {
  if (!code.trim()) {
    throw new Error('Code khali hai! Kuch code likho.')
  }

  try {
    // Step 1: AI analyzes the code
    console.log('🤖 AI analyzing code...')
    const analysis = await analyzeCodeWithAI(code, language)
    
    // Step 2: AI generates Mermaid flowchart
    console.log('🎨 AI generating flowchart...')
    const mermaidSyntax = await generateMermaidWithAI(analysis.elements, code, language)
    
    return {
      elements: analysis.elements,
      mermaidSyntax: mermaidSyntax,
      complexity: analysis.complexity,
      mainPurpose: analysis.mainPurpose,
      keyLogic: analysis.keyLogic
    }
  } catch (error) {
    console.error('AI analysis failed:', error)
    throw error
  }
}

// Fallback for when AI is not available
export function analyzeFallback(code, language) {
  throw new Error('AI is required for this app. Please add VITE_GEMINI_API_KEY to your .env file. Get a free key from https://makersuite.google.com/app/apikey')
}
