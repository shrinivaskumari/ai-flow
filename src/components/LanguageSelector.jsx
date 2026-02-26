import './LanguageSelector.css'

function LanguageSelector({ language, vernacularLang, onLanguageChange, onVernacularChange }) {
  return (
    <div className="language-selector">
      <div className="selector-group">
        <label>Programming Language:</label>
        <select value={language} onChange={(e) => onLanguageChange(e.target.value)}>
          <option value="javascript">JavaScript</option>
          <option value="python">Python</option>
          <option value="java">Java</option>
          <option value="cpp">C++</option>
        </select>
      </div>
      
      <div className="selector-group">
        <label>Explanation Language:</label>
        <select value={vernacularLang} onChange={(e) => onVernacularChange(e.target.value)}>
          <option value="hinglish">Hinglish</option>
          <option value="hindi">हिंदी (Hindi)</option>
          <option value="marathi">मराठी (Marathi)</option>
          <option value="english">English</option>
        </select>
      </div>
    </div>
  )
}

export default LanguageSelector
