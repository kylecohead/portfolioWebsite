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
    if (darkMode) {
      document.body.classList.add('dark-mode')
    } else {
      document.body.classList.remove('dark-mode')
    }
  }, [darkMode])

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
      
      <div className="main-content">
        <div className="content-area">
          {renderContent()}
        </div>
      </div>
    </div>
  )
}

export default App
