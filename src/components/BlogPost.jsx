import './BlogPost.css'

function BlogPost({ title, date, excerpt, content, tags = [], readTime }) {
  return (
    <article className="blog-post">
      <div className="blog-post-header">
        <h2 className="blog-post-title">{title}</h2>
        <div className="blog-post-meta">
          <span className="blog-post-date">{date}</span>
          {readTime && <span className="blog-post-read-time">{readTime} min read</span>}
        </div>
      </div>
      
      {excerpt && (
        <div className="blog-post-excerpt">
          <p>{excerpt}</p>
        </div>
      )}
      
      <div className="blog-post-content">
        {typeof content === 'string' ? <p>{content}</p> : content}
      </div>
      
      {tags.length > 0 && (
        <div className="blog-post-tags">
          {tags.map((tag, index) => (
            <span key={index} className="blog-tag">{tag}</span>
          ))}
        </div>
      )}
    </article>
  )
}

export default BlogPost
