import './App.css'
import Profile from './components/Profile'
import BlogSection from './components/BlogSection'
import BlogPost from './components/BlogPost'

function App() {
  return (
    <div className="app-container">
      <Profile />
      
      <div className="main-content">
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
