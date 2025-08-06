import { useState, useEffect } from 'react'
import './App.css'
import Profile from './components/Profile'
import BlogSection from './components/BlogSection'
import BlogPost from './components/BlogPost'

function App() {
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode')
    } else {
      document.body.classList.remove('dark-mode')
    }
  }, [darkMode])

  return (
    <div className="app-container">
      <Profile />
      
      <div className="main-content">
        {/* Light and dark mode toggle button */}
        <div 
          onClick={() => setDarkMode(!darkMode)}
          style={{
            position: 'fixed',
            top: '20px',
            right: '20px',
            zIndex: 1000,
            width: '80px',
            height: '40px',
            borderRadius: '25px',
            background: darkMode ? 'linear-gradient(125deg, var(--primary-color) 0%, var(--secondary-color) 100%)' : 'linear-gradient(125deg, var(--primary-color) 0%, var(--secondary-color) 100%)',
            cursor: 'pointer',
            transition: 'background 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            padding: '4px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
            border: darkMode ? '2px solid #34495e' : '2px solid #bdc3c7'
          }}
        >
          {/* Sliding Circle */}
          <div
            style={{
              width: '30px',
              height: '30px',
              borderRadius: '50%',
              background: darkMode ? 'var(--card-bg)' : 'var(--card-bg)',
              transform: darkMode ? 'translateX(38px)' : 'translateX(0px)',
              transition: 'transform 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '14px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.3)'
            }}
          >
          </div>
          
          {/* Background Icons */}
          <div
            style={{
              position: 'absolute',
              left: '11px',
              fontSize: '16px',
              opacity: darkMode ? 0.3 : 0.7,
              transition: 'opacity 0.3s ease'
            }}
          >
            ☀︎
          </div>
          <div
            style={{
              position: 'absolute',
              right: '12px',
              fontSize: '16px',
              opacity: darkMode ? 0.7 : 0.3,
              transition: 'opacity 0.3s ease'
            }}
          >
            ☾
          </div>
        </div>

        <BlogSection 
          title="GIT Bisect"
          subtitle="Welcome to my blog, it's a Web Dev project coded by me!"
        >
          <BlogPost
            title="Welcome to my Website"
            date="August 5, 2025"
            readTime={2}
            excerpt="An introduction to my blog and why this website exists"
            content={
              <div>
                <p>
                  I am an aspiring Data Engineer, which means I will one day 
                  be a qualified Electrical and Electronic Engineer, who specialises
                   in Data (if all goes to plan).
                </p>
                <p>
                  I'm currently in my third year at Stellenbosch University and this website is the first project
                  for a Web Development module (Computer Science 343) that I am taking this semester. The
                  project focuses on front end development, using React and Vite.
                </p>            
              </div>
            }
            tags={["Welcome", "Web Dev", "Engineering", "Blog", "Student"]}
          />
          
        </BlogSection>
      </div>
    </div>
  )
}

export default App
