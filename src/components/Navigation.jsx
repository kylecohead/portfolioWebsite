import { useState, useEffect } from 'react'
import './Navigation.css'

function Navigation({ activeSection, onSectionChange, darkMode, onDarkModeToggle, onLoginClick, onLogoutClick, isAuthenticated }) {
  // Auto-hide navigation on scroll down
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  const navItems = [
    { id: 'blog', label: 'Blog' },
    { id: 'education', label: 'Education' },
    { id: 'experience', label: 'Experience & Skills' },
    { id: 'additional', label: 'Additional' }
  ]

  const handleScroll = () => {
    const y = window.scrollY
    if (y <= 0) {
      setIsVisible(true)
    } else if (y > lastScrollY && y > 100) {
      // Hide nav when scrolling down past 100px
      setIsVisible(false)
    } else if (y < lastScrollY) {
      // Show nav when scrolling up
      setIsVisible(true)
    }
    setLastScrollY(y)
  }

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  return (
    <nav className={`navigation ${isVisible ? 'nav-visible' : 'nav-hidden'}`}>
      <div className="nav-buttons">
        {/* Navigation section buttons */}
        {navItems.map((item) => (
          <button 
            key={item.id}
            className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
            onClick={() => onSectionChange(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      
      <div className="nav-right-cluster">
        {/* Dark/light mode toggle */}
        <div 
          className="dark-mode-toggle"
          onClick={onDarkModeToggle}
        >
          <div className={`toggle-slider ${darkMode ? 'dark' : ''}`}>
            {darkMode ? '☾' : '☀︎'}
          </div>
        </div>
        {/* Login/logout button */}
        <button
          className={`nav-auth-btn ${isAuthenticated ? 'logout' : 'login'}`}
          onClick={isAuthenticated ? onLogoutClick : onLoginClick}
        >
          {isAuthenticated ? 'Logout' : 'Login'}
        </button>
      </div>
    </nav>
  )
}

export default Navigation