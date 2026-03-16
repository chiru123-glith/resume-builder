import { useState } from 'react'
import './App.css'

function titleCase(text) {
  return text
    .split(' ')
    .map((word) => {
      if (!word) return ''
      return word[0].toUpperCase() + word.slice(1)
    })
    .join(' ')
}

function App() {
  const [resumeText, setResumeText] = useState('')
  const [skills, setSkills] = useState([])
  const [skillInput, setSkillInput] = useState('')
  const [duplicateWarning, setDuplicateWarning] = useState('')
  const [lastEdited, setLastEdited] = useState(new Date())

  const words = resumeText.trim().split(/\s+/).filter(Boolean).length
  const characters = resumeText.length
  const letters = (resumeText.match(/[a-zA-Z]/g) || []).length
  const paragraphs = resumeText
    .split('\n')
    .filter((p) => p.trim() !== '')
    .length
  const readingTime = Math.ceil(words / 200)

  const tooLong = words > 700
  const showCapitalSuggestion =
    resumeText.length > 0 && resumeText === resumeText.toLowerCase()
  const capitalSuggestion = showCapitalSuggestion
    ? titleCase(resumeText)
    : ''

  function handleTextChange(event) {
    setResumeText(event.target.value)
    setLastEdited(new Date())
  }

  function addSkill() {
    const skill = skillInput.trim()
    if (!skill) return

    if (skills.includes(skill)) {
      setDuplicateWarning(`Duplicate skill detected: ${skill}`)
      return
    }

    setSkills((prev) => [...prev, skill])
    setDuplicateWarning('')
    setSkillInput('')
    setLastEdited(new Date())
  }

  function handleSkillKeyDown(event) {
    if (event.key === 'Enter') {
      event.preventDefault()
      addSkill()
    }
  }

  return (
    <div className="resume-builder">
      <h1>Resume Builder</h1>

      <div className="container">
        <section className="editor">
          <h2>Professional Summary</h2>

          <textarea
            id="resumeText"
            value={resumeText}
            onChange={handleTextChange}
            placeholder="Write your resume content..."
          />

          <div className="suggestion" id="capitalSuggestion">
            {capitalSuggestion ? `Suggestion: ${capitalSuggestion}` : null}
          </div>

          <h2>Skills</h2>

          <input
            type="text"
            id="skillInput"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={handleSkillKeyDown}
            placeholder="Enter a skill"
          />

          <button type="button" onClick={addSkill}>
            Add Skill
          </button>

          <p className="warning" id="duplicateWarning">
            {duplicateWarning}
          </p>

          <div id="skillList">
            {skills.map((skill) => (
              <span key={skill} className="skill">
                {skill}
              </span>
            ))}
          </div>
        </section>

        <aside className="analytics">
          <h2>Resume Content Analysis</h2>

          <p>
            Words: <span id="wordCount">{words}</span>
          </p>

          <p>
            Characters: <span id="charCount">{characters}</span>
          </p>

          <p>
            Letters: <span id="letterCount">{letters}</span>
          </p>

          <p>
            Paragraphs: <span id="paraCount">{paragraphs}</span>
          </p>

          <p>
            Estimated Reading Time: <span id="readTime">{readingTime}</span>{' '}
            minutes
          </p>

          <p className="warning" id="lengthWarning">
            {tooLong ? 'The recommended resume length is under 700 words. Please consider reducing the content for better readability.' : null}
          </p>

          <p>Recommended length: 300–700 words</p>

          <p>Last Edited: {lastEdited.toLocaleString()}</p>
        </aside>
      </div>
    </div>
  )
}

export default App

