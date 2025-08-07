// BlogPost.jsx - Individual blog post display component
import './BlogPost.css';

function BlogPost({ post, onDelete, onEdit }) {
  // If no other blog posts, show my initial blog post
  if (!post) {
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
    );
  }

  // Handles post deletion
  const handleDelete = () => {
    if (onDelete) {
      onDelete(post.id); // Call the delete function passed from parent
    }
  };

  // Handles post editing
  const handleEdit = () => {
    if (onEdit) {
      onEdit(post); // Call the edit function and pass post data
    }
  };

  // Formats content with line breaks (Reference: Claude - for help on how to do this)
  const formatContent = (content) => {
    // Split content using line breaks and create paragraphs 
    return content.split('\n').map((paragraph, index) => {
      if (paragraph.trim()) {
        return <p key={index}>{paragraph}</p>;
      }
      return null;
    }).filter(Boolean); // Remove null values
  };

  return (
    <article className="blog-post">
      {/* Header with title and date posted */}
      <div className="blog-post-header">
        <h2 className="blog-post-title">{post.title}</h2>
        <div className="blog-post-meta">
          <span className="blog-post-date">{post.date}</span>
          {/* Action buttons container */}
          <div className="post-actions">
            {/* Show edit button if onEdit function is provided */}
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
            {/* Show delete button if onDelete function is provided */}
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

      {/* Excerpt */}
      {post.excerpt && (
        <div className="blog-post-excerpt">
          <p>{post.excerpt}</p>
        </div>
      )}

      {/* Uploaded media (images) */}
      {post.images && post.images.length > 0 && (
        <div className="blog-post-images">
          {post.images.map((image, index) => (
            <div key={image.id || index} className="blog-image-container">
              <img 
                src={image.url} 
                alt={image.name || `Image ${index + 1}`}
                className="blog-image"
                loading="lazy" // Lazy load images for better performance (Claude)
              />
              {image.name && (
                <p className="image-caption">{image.name}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Content */}
      <div className="blog-post-content">
        <div>
          {formatContent(post.content)}
        </div>
      </div>

      {/* Tags */}
      {post.tags && post.tags.length > 0 && (
        <div className="blog-post-tags">
          {post.tags.map((tag, index) => (
            <span key={index} className="blog-tag">{tag}</span>
          ))}
        </div>
      )}
    </article>
  );
}

export default BlogPost;
