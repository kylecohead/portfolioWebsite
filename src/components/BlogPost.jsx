import './BlogPost.css';

function BlogPost({ post, onDelete, onEdit }) {
  if (!post) {
    return (
      <article className="blog-post">
        <div className="blog-post-header">
          <h2 className="blog-post-title">Welcome to my Website</h2>
          <span className="blog-post-date">August 5, 2025</span>
        </div>
        
        <div className="blog-post-excerpt">
          <p>An introduction to the website author (me) and why this website exists</p>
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
    );
  }

  const handleDelete = () => onDelete && onDelete(post.id);
  const handleEdit = () => onEdit && onEdit(post);

  const formatContent = (content) =>
    content
      .split('\n')
      .map((p, i) => (p.trim() ? <p key={i}>{p}</p> : null))
      .filter(Boolean);

  return (
    <article className="blog-post">
      <div className="blog-post-header">
        <h2 className="blog-post-title">{post.title}</h2>
        <div className="blog-post-meta">
          <span className="blog-post-date">{post.date}</span>
          <div className="post-actions">
            {onEdit && (
              <button 
                onClick={handleEdit}
                className="edit-post-btn"
                aria-label={`Edit post: ${post.title}`}
                title="Edit this post"
              >
                Edit
              </button>
            )}
            {onDelete && (
              <button 
                onClick={handleDelete}
                className="delete-post-btn"
                aria-label={`Delete post: ${post.title}`}
                title="Delete this post"
              >
                Delete
              </button>
            )}
          </div>
        </div>
      </div>

      {post.excerpt && (
        <div className="blog-post-excerpt">
          <p>{post.excerpt}</p>
        </div>
      )}

      {post.images && post.images.length > 0 && (
        <div className="blog-post-images">
          {post.images.map((image, index) => (
            <div key={image.id || index} className="blog-image-container">
              <img 
                src={image.url} 
                alt={image.name || `Image ${index + 1}`}
                className="blog-image"
                loading="lazy"
              />
              {image.name && (
                <p className="image-caption">{image.name}</p>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="blog-post-content">
        <div>
          {formatContent(post.content)}
        </div>
      </div>

      {post.tags && post.tags.length > 0 && (
        <div className="blog-post-tags">
          <div className="blog-tags-left">
            {post.tags.map((tag, index) => (
              <span key={index} className="blog-tag">{tag}</span>
            ))}
          </div>
          {post.authorName && (
            <div className="blog-author-right">
              <span className="blog-post-date">by {post.authorName}</span>
            </div>
          )}
        </div>
      )}
    </article>
  );
}

export default BlogPost;
