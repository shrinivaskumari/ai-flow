import { useState } from 'react'
import { analyzeCodePureAI } from '../utils/aiCodeAnalyzer'
import { isAIReady } from '../services/aiService'
import './CodeEditor.css'

function CodeEditor({ code, language, onCodeChange, onGenerate, selectedElement }) {
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleGenerate = async () => {
    if (!isAIReady()) {
      setError('AI not configured! Please add VITE_GEMINI_API_KEY to .env file. Get free key from https://makersuite.google.com/app/apikey')
      return
    }

    setLoading(true)
    setError(null)
    
    try {
      const result = await analyzeCodePureAI(code, language)
      onGenerate(result)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const sampleCode = {
    javascript: `function findMax(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}

const numbers = [3, 7, 2, 9, 1];
const result = findMax(numbers);
console.log(result);`,
    python: `def find_max(arr):
    max_val = arr[0]
    for num in arr[1:]:
        if num > max_val:
            max_val = num
    return max_val

numbers = [3, 7, 2, 9, 1]
result = find_max(numbers)
print(result)`,
    java: `public class MaxFinder {
    public static int findMax(int[] arr) {
        int max = arr[0];
        for (int i = 1; i < arr.length; i++) {
            if (arr[i] > max) {
                max = arr[i];
            }
        }
        return max;
    }
}`,
    cpp: `#include <iostream>
using namespace std;

int findMax(int arr[], int size) {
    int max = arr[0];
    for (int i = 1; i < size; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}`
  }

  const loadSample = () => {
    onCodeChange(sampleCode[language] || sampleCode.javascript)
  }

  return (
    <div className="code-editor">
      <div className="editor-header">
        <h2>📝 Apna Code Yahan Likho</h2>
        <button onClick={loadSample} className="btn-secondary">
          Sample Load Karo
        </button>
      </div>
      
      <textarea
        className="code-input"
        value={code}
        onChange={(e) => onCodeChange(e.target.value)}
        placeholder="Apna code yahan paste karo... AI isko analyze karega!"
        spellCheck="false"
      />
      
      {error && (
        <div className="error-message">
          ⚠️ {error}
        </div>
      )}
      
      <button 
        onClick={handleGenerate}
        className="btn-primary"
        disabled={!code.trim() || loading}
      >
        {loading ? '🤖 AI Analyzing...' : '🎨 AI se Flowchart Banao'}
      </button>
      
      {!isAIReady() && (
        <div className="error-message" style={{marginTop: '1rem'}}>
          <strong>⚠️ AI Not Configured</strong>
          <p>This is a pure AI app. Get a free Gemini API key:</p>
          <ol style={{marginLeft: '1.5rem', marginTop: '0.5rem'}}>
            <li>Visit <a href="https://makersuite.google.com/app/apikey" target="_blank" rel="noopener noreferrer">Google AI Studio</a></li>
            <li>Create API key (free, no credit card)</li>
            <li>Add to .env file: VITE_GEMINI_API_KEY=your_key</li>
            <li>Restart the dev server</li>
          </ol>
        </div>
      )}
    </div>
  )
}

export default CodeEditor
