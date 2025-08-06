import './Navigation.css'

function Navigation({ activeSection, onSectionChange, darkMode, onDarkModeToggle }) {
  const navItems = [
    { id: 'blog', label: 'Blog' },
    { id: 'education', label: 'Education' },
    { id: 'experience', label: 'Experience & Skills' },
    { id: 'additional', label: 'Additional' }
  ]

  return (
    <nav className="navigation">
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