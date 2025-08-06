import './BlogPost.css'

function BlogPost() {
  return (
    <article className="blog-post">
      <div className="blog-post-header">
        <h2 className="blog-post-title">Welcome to my Website</h2>
          <span className="blog-post-date">August 5, 2025</span>
      </div>
      
      <div className="blog-post-excerpt">
        <p>An introduction to me and why this website exists</p>
      </div>
      
      <div className="blog-post-content">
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
      </div>
      
      <div className="blog-post-tags">
        <span className="blog-tag">Welcome</span>
        <span className="blog-tag">Web Dev</span>
        <span className="blog-tag">Engineering</span>
        <span className="blog-tag">Blog</span>
        <span className="blog-tag">Student</span>
      </div>
    </article>
  )
}

export default BlogPost
