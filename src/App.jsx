import { useState, useEffect } from 'react'
import CodeEditor from './components/CodeEditor'
import FlowchartViewer from './components/FlowchartViewer'
import LanguageSelector from './components/LanguageSelector'
import ExplanationPanel from './components/ExplanationPanel'
import { initializeAI, isAIReady } from './services/aiService'
import './App.css'

function App() {
  const [code, setCode] = useState('')
  const [language, setLanguage] = useState('javascript')
  const [vernacularLang, setVernacularLang] = useState('hinglish')
  const [flowchart, setFlowchart] = useState(null)
  const [selectedElement, setSelectedElement] = useState(null)
  const [aiEnabled, setAiEnabled] = useState(false)

  useEffect(() => {
    const isAiReady = initializeAI()
    setAiEnabled(isAiReady)
  }, [])

  return (
    <div className="app">
      <header className="app-header">
        <h1>
          🤖 Drishya Code AI
          {aiEnabled ? (
            <span style={{fontSize: '0.5em', color: '#4caf50'}}> ✓ Active</span>
          ) : (
            <span style={{fontSize: '0.5em', color: '#ff6b6b'}}> ⚠ Setup Required</span>
          )}
        </h1>
        <p>Pure AI-Powered Code Visualization</p>
        {!aiEnabled && (
          <p style={{fontSize: '0.9em', color: '#ff6b6b', marginTop: '0.5rem'}}>
            ⚠️ AI Required: Add Gemini API key to .env file
          </p>
        )}
        <LanguageSelector 
          language={language}
          vernacularLang={vernacularLang}
          onLanguageChange={setLanguage}
          onVernacularChange={setVernacularLang}
        />
      </header>
      
      <main className="app-main">
        <CodeEditor 
          code={code}
          language={language}
          onCodeChange={setCode}
          onGenerate={setFlowchart}
          selectedElement={selectedElement}
        />
        
        <div className="visualization-section">
          <FlowchartViewer 
            flowchart={flowchart}
            onElementClick={setSelectedElement}
          />
          
          <ExplanationPanel 
            element={selectedElement}
            vernacularLang={vernacularLang}
            code={code}
            language={language}
            flowchartData={flowchart}
          />
        </div>
      </main>
    </div>
  )
}

export default App

export default App
