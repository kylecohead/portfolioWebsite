import './BlogPost.css';

function BlogPost({ post, onDelete, onEdit }) {
  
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
