import './BlogSection.css'

function BlogSection({ title, subtitle, children, className = '' }) {
  return (
    <section className={`blog-section ${className}`}>
      {title && (
        <div className="blog-section-header">
          <h1 className="blog-section-title">{title}</h1>
          {subtitle && <p className="blog-section-subtitle">{subtitle}</p>}
        </div>
      )}
      <div className="blog-section-content">
        {children}
      </div>
    </section>
  )
}

export default BlogSection
