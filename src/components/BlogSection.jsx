import './BlogSection.css'
import BlogPost from './BlogPost'

function BlogSection() {
  return (
    <section className="blog-section">
      <div className="blog-section-header">
        <h1 className="blog-section-title">GIT Bisect</h1>
        <p className="blog-section-subtitle">Welcome to my blog, it's a Web Dev project coded by me!</p>
      </div>
      <div className="blog-section-content">
        <BlogPost />
      </div>
    </section>
  )
}

export default BlogSection
