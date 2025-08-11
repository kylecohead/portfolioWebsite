import { useState, useEffect } from 'react'
import './App.css'
import Profile from './components/Profile'
import Navigation from './components/Navigation'
import BlogSection from './components/BlogSection'
import Education from './components/Education'
import Experience from './components/Experience'
import Additional from './components/Additional'

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [activeSection, setActiveSection] = useState('blog')

  useEffect(() => {
    document.body.classList.toggle('dark-mode', darkMode)
  }, [darkMode])

  useEffect(() => {
    if (activeSection === 'education') {
      document.body.classList.add('education-locked')
    } else {
      document.body.classList.remove('education-locked')
    }
  }, [activeSection])

  const renderContent = () => {
    switch(activeSection) {
      case 'education':
        return <Education />
      case 'experience':
        return <Experience />
      case 'additional':
        return <Additional />
      case 'blog':
      default:
        return <BlogSection />
    }
  }

  return (
    <div className="app-container">
      <Navigation 
        activeSection={activeSection} 
        onSectionChange={setActiveSection}
        darkMode={darkMode}
        onDarkModeToggle={() => setDarkMode(!darkMode)}
      />
      
      <Profile />
      
  <div className={`main-content ${activeSection==='education' ? 'lock-scroll' : ''}`}>
        {renderContent()}
      </div>
    </div>
  )
}

export default App
