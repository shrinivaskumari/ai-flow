import { useEffect, useRef } from 'react'
import mermaid from 'mermaid'
import './FlowchartViewer.css'

mermaid.initialize({ 
  startOnLoad: false,
  theme: 'default',
  flowchart: {
    useMaxWidth: true,
    htmlLabels: true,
    curve: 'basis'
  }
})

function FlowchartViewer({ flowchart, onElementClick }) {
  const containerRef = useRef(null)

  useEffect(() => {
    if (flowchart && containerRef.current) {
      const renderChart = async () => {
        try {
          containerRef.current.innerHTML = ''
          const { svg } = await mermaid.render('flowchart', flowchart.mermaidSyntax)
          containerRef.current.innerHTML = svg
          
          // Add click handlers
          const nodes = containerRef.current.querySelectorAll('.node')
          nodes.forEach((node, index) => {
            node.style.cursor = 'pointer'
            node.addEventListener('click', () => {
              if (flowchart.elements[index]) {
                onElementClick(flowchart.elements[index])
              }
            })
          })
        } catch (error) {
          console.error('Mermaid rendering error:', error)
          containerRef.current.innerHTML = '<p>Flowchart render nahi ho paya</p>'
        }
      }
      renderChart()
    }
  }, [flowchart, onElementClick])

  if (!flowchart) {
    return (
      <div className="flowchart-viewer empty">
        <div className="empty-state">
          <h3>👈 Code dalo aur flowchart dekho!</h3>
          <p>Apna code left side mein paste karo aur "Flowchart Banao" button dabao</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flowchart-viewer">
      <h2>🎨 Visual Flowchart</h2>
      <div ref={containerRef} className="mermaid-container" />
    </div>
  )
}

export default FlowchartViewer
