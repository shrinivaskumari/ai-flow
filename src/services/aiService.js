import { GoogleGenerativeAI } from '@google/generative-ai'

let genAI = null
let model = null

export function initializeAI() {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY
  if (apiKey && apiKey !== 'your_gemini_api_key_here') {
    genAI = new GoogleGenerativeAI(apiKey)
    model = genAI.getGenerativeModel({ model: 'gemini-pro' })
    return true
  }
  return false
}

export function isAIReady() {
  return model !== null
}

// AI-powered code analysis and flowchart generation
export async function analyzeCodeWithAI(code, language) {
  if (!model) {
    throw new Error('AI not initialized. Please add VITE_GEMINI_API_KEY to .env file')
  }

  const prompt = `You are an expert code analyzer. Analyze this ${language} code and break it down into logical flow elements.

Code:
\`\`\`${language}
${code}
\`\`\`

Provide a detailed analysis in JSON format:
{
  "elements": [
    {
      "id": "unique_id",
      "type": "start|process|decision|loop|function|end",
      "content": "brief description",
      "codeLines": [line_numbers],
      "explanation": "what this element does"
    }
  ],
  "complexity": "simple|moderate|complex",
  "mainPurpose": "what the code does overall",
  "keyLogic": "main logical flow"
}

Element types:
- start: Program entry point
- process: Variable assignment, calculations, simple statements
- decision: if/else, switch, ternary operators
- loop: for, while, do-while loops
- function: Function declarations and calls
- end: Program exit or return

Be thorough and capture ALL logical elements including variable declarations, conditions, loops, and function calls.`

  try {
    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()
    
    // Extract JSON from response
    const jsonMatch = text.match(/\{[\s\S]*\}/s)
    if (jsonMatch) {
      const analysis = JSON.parse(jsonMatch[0])
      return analysis
    }
    
    throw new Error('AI response format invalid')
  } catch (error) {
    console.error('AI analysis error:', error)
    throw new Error(`AI analysis failed: ${error.message}`)
  }
}

// AI-powered Mermaid flowchart generation
export async function generateMermaidWithAI(elements, code, language) {
  if (!model) {
    throw new Error('AI not initialized')
  }

  const prompt = `Generate a Mermaid.js flowchart syntax for this code flow.

Code Language: ${language}
Elements: ${JSON.stringify(elements, null, 2)}

Create a clear, logical Mermaid flowchart using these rules:
1. Use appropriate shapes:
   - ([Start/End]) for start/end
   - [Process] for processes
   - {Decision} for decisions
   - [/Loop/] for loops
   - [[Function]] for functions
2. Show clear flow with arrows (-->)
3. Label decision branches (Yes/No or True/False)
4. Keep labels concise but meaningful
5. Use proper Mermaid syntax

Return ONLY the Mermaid syntax starting with "graph TD" or "flowchart TD".
Make it visually clear and easy to understand.`

  try {
    const result = await model.generateContent(prompt)
    const response = await result.response
    let mermaidSyntax = response.text().trim()
    
    // Clean up the response
    mermaidSyntax = mermaidSyntax.replace(/```mermaid\n?/g, '')
    mermaidSyntax = mermaidSyntax.replace(/```\n?/g, '')
    mermaidSyntax = mermaidSyntax.trim()
    
    // Ensure it starts with graph or flowchart
    if (!mermaidSyntax.startsWith('graph') && !mermaidSyntax.startsWith('flowchart')) {
      mermaidSyntax = 'graph TD\n' + mermaidSyntax
    }
    
    return mermaidSyntax
  } catch (error) {
    console.error('Mermaid generation error:', error)
    throw new Error(`Flowchart generation failed: ${error.message}`)
  }
}

export async function generateAIExplanation(element, code, language, vernacularLang) {
  if (!model) {
    return null
  }

  const languageMap = {
    hinglish: 'Hinglish (Hindi-English mix)',
    hindi: 'Hindi',
    marathi: 'Marathi',
    english: 'English'
  }

  const prompt = `You are a friendly Indian coding tutor explaining code to students from Tier-2 and Tier-3 cities.

Code Element Type: ${element.type}
Code Content: ${element.content}
Full Code Context:
${code}

Programming Language: ${language}
Explanation Language: ${languageMap[vernacularLang]}

Provide a clear, simple explanation in ${languageMap[vernacularLang]} that:
1. Explains what this code element does
2. Uses culturally relevant Indian examples (cricket, Bollywood, festivals, daily life)
3. Focuses on LOGIC understanding, not syntax memorization
4. Keeps it conversational and friendly
5. Is 2-3 sentences maximum

Format your response as JSON:
{
  "explanation": "your explanation here",
  "culturalNote": "a memorable cultural analogy"
}

Remember: Use ${languageMap[vernacularLang]} language naturally!`

  try {
    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()
    
    // Try to parse JSON response
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0])
    }
    
    // Fallback if not JSON
    return {
      explanation: text,
      culturalNote: null
    }
  } catch (error) {
    console.error('AI explanation error:', error)
    return null
  }
}

export async function improveFlowchart(code, language, elements) {
  if (!model) {
    return null
  }

  const prompt = `Analyze this ${language} code and suggest improvements for the flowchart visualization:

Code:
${code}

Current Elements Detected: ${elements.length}

Provide suggestions in JSON format:
{
  "suggestions": ["suggestion 1", "suggestion 2"],
  "complexity": "simple|moderate|complex",
  "missingElements": ["element type 1", "element type 2"]
}

Focus on: loops, conditionals, functions, error handling, and logical flow.`

  try {
    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()
    
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0])
    }
    return null
  } catch (error) {
    console.error('AI flowchart improvement error:', error)
    return null
  }
}

export async function generateQuizQuestion(element, code, vernacularLang) {
  if (!model) {
    return null
  }

  const languageMap = {
    hinglish: 'Hinglish',
    hindi: 'Hindi',
    marathi: 'Marathi',
    english: 'English'
  }

  const prompt = `Generate an interview-style question about this code element in ${languageMap[vernacularLang]}:

Element: ${element.type}
Code: ${element.content}
Context: ${code}

Create a question that tests LOGIC understanding (not syntax). Format as JSON:
{
  "question": "your question in ${languageMap[vernacularLang]}",
  "hint": "a helpful hint",
  "expectedAnswer": "what the answer should cover"
}

Make it conversational and interview-friendly!`

  try {
    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()
    
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0])
    }
    return null
  } catch (error) {
    console.error('AI quiz generation error:', error)
    return null
  }
}
