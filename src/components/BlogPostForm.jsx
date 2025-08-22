import { useState } from 'react';
import './BlogPostForm.css';

function BlogPostForm({ onSubmit, onCancel, initialData = null }) {
  const [title, setTitle] = useState(initialData?.title || '');
  const [excerpt, setExcerpt] = useState(initialData?.excerpt || '');
  const [content, setContent] = useState(initialData?.content || '');
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState(initialData?.tags || []);
  const [images, setImages] = useState(initialData?.images || []);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    // form validation messages
    const newErrors = {};
    if (!title.trim()) newErrors.title = 'Title is required';
    else if (title.length > 80) newErrors.title = 'Title must be less than 80 characters';

    if (!excerpt.trim()) newErrors.excerpt = 'Excerpt is required';
    else if (excerpt.length > 200) newErrors.excerpt = 'Excerpt must be less than 200 characters';

    if (!content.trim()) newErrors.content = 'Content is required';
    else if (content.length > 1000) newErrors.content = 'Content must be less than 1000 characters';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddTag = () => {
    const newTag = tagInput.trim().toLowerCase();
    if (newTag && !tags.includes(newTag)) {
      setTags([...tags, newTag]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleImageUpload = (event) => {
    const files = Array.from(event.target.files);
    files.forEach(file => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const newImage = {
            id: Date.now() + Math.random(),
            name: file.name,
            url: e.target.result,
            file
          };
          setImages(prev => [...prev, newImage]);
        };
        reader.readAsDataURL(file);
      }
    });
    event.target.value = '';
  };

  const handleRemoveImage = (imageId) => {
    setImages(images.filter(img => img.id !== imageId));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    const postData = {
      title: title.trim(),
      excerpt: excerpt.trim(),
      content: content.trim(),
      tags,
      images
    };
    onSubmit(postData);
  };

  const handleTagKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTag();
    }
  };

  return (
    <article className="blog-post blog-post-form-container">
      <form onSubmit={handleSubmit} className="blog-post-form">
        <div className="blog-post-header">
          <h2>{initialData ? 'Edit Blog Post' : 'Create New Blog Post'}</h2>
        </div>
        
        <div className="form-group">
          <label htmlFor="title">Title *</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter blog post title..."
            className={errors.title ? 'error' : ''}
          />
          {errors.title && <span className="error-message">{errors.title}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="excerpt">Excerpt *</label>
          <textarea
            id="excerpt"
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="Brief description of your post..."
            rows="3"
            className={errors.excerpt ? 'error' : ''}
          />
          {errors.excerpt && <span className="error-message">{errors.excerpt}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="content">Content *</label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your blog post content here..."
            rows="10"
            className={errors.content ? 'error' : ''}
          />
          {errors.content && <span className="error-message">{errors.content}</span>}
        </div>

        <div className="form-group">
          <label>Tags</label>
          <div className="tags-input-container">
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyPress={handleTagKeyPress}
              placeholder="Add a tag and press Enter..."
            />
            <button type="button" onClick={handleAddTag} className="add-tag-btn">
              Add Tag
            </button>
          </div>
          
          <div className="tags-display">
            {tags.map((tag, index) => (
              <span key={index} className="tag-item">
                {tag}
                <button
                  type="button"
                  onClick={() => handleRemoveTag(tag)}
                  className="remove-tag-btn"
                  aria-label={`Remove ${tag} tag`}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="images">Images</label>
          <input
            type="file"
            id="images"
            multiple
            accept="image/*"
            onChange={handleImageUpload}
            className="file-input"
          />
          
          {images.length > 0 && (
            <div className="images-preview">
              {images.map((image) => (
                <div key={image.id} className="image-preview-item">
                  <img src={image.url} alt={image.name} className="preview-image" />
                  <div className="image-info">
                    <span className="image-name">{image.name}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(image.id)}
                      className="remove-image-btn"
                      aria-label={`Remove ${image.name}`}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="form-actions">
          <button type="submit" className="submit-btn">
            {initialData ? 'Update Post' : 'Create Post'}
          </button>
          <button type="button" onClick={onCancel} className="cancel-btn">
            Cancel
          </button>
        </div>
      </form>
    </article>
  );
}

export default BlogPostForm;
