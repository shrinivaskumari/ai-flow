import { useState, useEffect } from 'react'
import { generateAIExplanation, generateQuizQuestion } from '../services/aiService'
import './ExplanationPanel.css'

function ExplanationPanel({ element, vernacularLang, code, language, flowchartData }) {
  const [aiExplanation, setAiExplanation] = useState(null)
  const [loading, setLoading] = useState(false)
  const [quizMode, setQuizMode] = useState(false)
  const [quiz, setQuiz] = useState(null)

  useEffect(() => {
    if (element) {
      // Auto-load AI explanation when element is selected
      loadAIExplanation()
      setQuiz(null)
      setQuizMode(false)
    }
  }, [element, vernacularLang])

  const loadAIExplanation = async () => {
    if (!element || !code) return
    
    setLoading(true)
    try {
      const aiExp = await generateAIExplanation(element, code, language, vernacularLang)
      if (aiExp) {
        setAiExplanation(aiExp)
      }
    } catch (error) {
      console.error('AI explanation failed:', error)
      setAiExplanation({
        explanation: 'AI explanation load nahi ho paya. Phir se try karo.',
        culturalNote: null
      })
    }
    setLoading(false)
  }

  const startQuiz = async () => {
    if (!element || !code) return
    
    setLoading(true)
    try {
      const quizData = await generateQuizQuestion(element, code, vernacularLang)
      if (quizData) {
        setQuiz(quizData)
        setQuizMode(true)
      }
    } catch (error) {
      console.error('Quiz generation failed:', error)
    }
    setLoading(false)
  }

  if (!element) {
    return (
      <div className="explanation-panel empty">
        <div className="empty-state">
          <h3>👆 Flowchart Element Select Karo</h3>
          <p>Kisi bhi flowchart element pe click karo to AI uska detailed explanation dega</p>
          {flowchartData && (
            <div style={{marginTop: '1.5rem', textAlign: 'left', background: '#f8f9fa', padding: '1rem', borderRadius: '8px'}}>
              <strong>📊 Code Analysis:</strong>
              <p style={{marginTop: '0.5rem'}}><strong>Purpose:</strong> {flowchartData.mainPurpose}</p>
              <p><strong>Complexity:</strong> {flowchartData.complexity}</p>
              <p><strong>Key Logic:</strong> {flowchartData.keyLogic}</p>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="explanation-panel">
      <h2>🤖 AI Explanation</h2>
      
      <div className="explanation-content">
        <span className="element-type">{element.type}</span>
        
        <div className="code-snippet">
          <code>{element.content}</code>
        </div>
        
        {!quizMode ? (
          <>
            {loading ? (
              <div className="explanation-text">
                <p>🤖 AI soch raha hai...</p>
              </div>
            ) : aiExplanation ? (
              <>
                <div className="explanation-text">
                  {aiExplanation.explanation}
                </div>
                
                {aiExplanation.culturalNote && (
                  <div className="cultural-note">
                    <strong>💡 Yaad Rakho:</strong> {aiExplanation.culturalNote}
                  </div>
                )}
              </>
            ) : (
              <div className="explanation-text">
                <p>AI explanation loading...</p>
              </div>
            )}

            <div className="action-buttons">
              <button 
                onClick={loadAIExplanation} 
                disabled={loading}
                className="btn-ai"
              >
                {loading ? '⏳ Loading...' : '🔄 Refresh Explanation'}
              </button>
              
              <button 
                onClick={startQuiz} 
                disabled={loading}
                className="btn-quiz"
              >
                {loading ? '⏳ Loading...' : '🎯 Viva Mode'}
              </button>
            </div>
          </>
        ) : (
          <div className="quiz-section">
            <h3>🎯 Interview Question</h3>
            <div className="quiz-question">
              {quiz.question}
            </div>
            
            <button 
              onClick={() => setQuizMode(false)}
              className="btn-secondary"
            >
              ← Back to Explanation
            </button>
            
            <details className="quiz-hint">
              <summary>💡 Hint chahiye?</summary>
              <p>{quiz.hint}</p>
            </details>
            
            <details className="quiz-answer">
              <summary>✅ Expected Answer</summary>
              <p>{quiz.expectedAnswer}</p>
            </details>
          </div>
        )}
      </div>
    </div>
  )
}

export default ExplanationPanel

export default ExplanationPanel
