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
          subtitle="Welcome to my blog. I coded it myself! Here, I 
          share my thoughts and experiences as an engineering student."
        >
          <BlogPost
            title="Welcome to My Engineering Journey"
            date="August 5, 2025"
            readTime={2}
            excerpt="An introduction to my blog and what you can expect from me"
            content={
              <div>
                <p>
                  I am an aspiring Data Engineer, which means I will one day 
                  be a qualified Electrical and Electronic Engineer, who majors
                   in Data (well that's the plan).
                </p>
                <p>
                  As a student in the engineering field, my goal with this blog 
                  is to show people that studying engineering is not as 
                  difficult and life-consuming as the common stigma leads people to believe. Yes, engineering can be challenging, but in my experience, the challenging parts 
                  are the parts that I have no interest in and they usually only last a semester at a time. 
                  Once you get through a tough module, it's over! And that the beauty 
                  about tertiary studies. 
                  If I were to find myself in a situation where I thought that 
                  every module I took was of no interest to me, then I'd know that
                  this degree was not the one for me - but that's not the case.
                </p>
                <p>

                  I like to believe that I have a well balanced student life, I keep physically fit, have a social life,
                  and still find time to relax and enjoy Stellenbosch. If you would like to hear about 
                  how I make it all come together, then stick around!

                </p>
              </div>
            }
            tags={["Welcome", "Balance", "Engineering", "Blog", "Student"]}
          />
          
        </BlogSection>
      </div>
    </div>
  )
}

export default App
