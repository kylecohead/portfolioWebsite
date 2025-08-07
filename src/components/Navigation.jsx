import { useState, useEffect } from 'react'
import './Navigation.css'

function Navigation({ activeSection, onSectionChange, darkMode, onDarkModeToggle }) {
  // Track if navigation should be visible
  const [isVisible, setIsVisible] = useState(true)
  // Track the last scroll position to get scroll direction
  const [lastScrollY, setLastScrollY] = useState(0)

  const navItems = [
    { id: 'blog', label: 'Blog' },
    { id: 'education', label: 'Education' },
    { id: 'experience', label: 'Experience & Skills' },
    { id: 'additional', label: 'Additional' }
  ]

  // Function to handle scrolling and det nav visibility (Claude helped me with this)
  const handleScroll = () => {
    const currentScrollY = window.scrollY
    
    // Show nav when scrolling up, hide when scrolling down
    if (currentScrollY < lastScrollY) {
      // Scrolling up
      setIsVisible(true)
    } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
      // Scrolling down and past 100px
      // The 100px threshold is to prevent hiding nav on small scrolls at the top
      setIsVisible(false)
    }
    
    // Always show nav when at top of page
    if (currentScrollY <= 0) {
      setIsVisible(true)
    }
    
    // Update last scroll position
    setLastScrollY(currentScrollY)
  }

  // Set up scroll event listener
  useEffect(() => {
    // Add scroll event listener
    window.addEventListener('scroll', handleScroll, { passive: true })
    
    // Cleanup function to remove event listener when component unmounts
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [lastScrollY]) // Re-run effect when lastScrollY changes

  return (
    <nav className={`navigation ${isVisible ? 'nav-visible' : 'nav-hidden'}`}>
      <div className="nav-buttons">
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
      
      <div 
        className="dark-mode-toggle"
        onClick={onDarkModeToggle}
      >
        <div className={`toggle-slider ${darkMode ? 'dark' : ''}`}>
          {darkMode ? '☾' : '☀︎'}
        </div>
      </div>
    </nav>
  )
}

export default Navigation