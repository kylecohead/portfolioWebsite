// BlogPostForm.jsx - creating and editing blog posts
import { useState } from 'react';
import './BlogPostForm.css';

function BlogPostForm({ onSubmit, onCancel, initialData = null }) {
  // State management for form fields
  const [title, setTitle] = useState(initialData?.title || ''); // Post title
  const [excerpt, setExcerpt] = useState(initialData?.excerpt || ''); // Short description
  const [content, setContent] = useState(initialData?.content || ''); // Content
  const [tagInput, setTagInput] = useState(''); // Input field for new tags
  const [tags, setTags] = useState(initialData?.tags || []); // Array of tags
  const [images, setImages] = useState(initialData?.images || []); // Array of uploaded images
  const [errors, setErrors] = useState({}); // Form errors

  // Function to validate inputs
  const validateForm = () => {
    const newErrors = {};
    
    // Check if title is provided and not too long (79 characters max)
    if (!title.trim()) {
      newErrors.title = 'Title is required';
    } else if (title.length > 80) {
      newErrors.title = 'Title must be less than 80 characters';
    }
    
    // Check if excerpt is provided and not too long (199 characters max)
    if (!excerpt.trim()) {
      newErrors.excerpt = 'Excerpt is required';
    } else if (excerpt.length > 200) {
      newErrors.excerpt = 'Excerpt must be less than 200 characters';
    }
    
    // Check if content is provided and not too long (999 characters max)
    if (!content.trim()) {
      newErrors.content = 'Content is required';
    } else if (content.length > 1000) {
      newErrors.content = 'Content must be less than 1000 characters';
    }

    setErrors(newErrors);
    
    // Return true if no errors found
    return Object.keys(newErrors).length === 0;
  };

  // Function to handle adding new tag
  const handleAddTag = () => {
    // Clean up tag input (remove whitespace and convert to lowercase)
    const newTag = tagInput.trim().toLowerCase();
    
    // Only add if tag is not empty and doesn't already exist
    if (newTag && !tags.includes(newTag)) {
      setTags([...tags, newTag]); // Add new tag to array
      setTagInput(''); // Clear input box
    }
  };

  // Function to remove a tag
  const handleRemoveTag = (tagToRemove) => {
    // Filter out tag to be removed
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  // Function to handle image uploading
  const handleImageUpload = (event) => {
    const files = Array.from(event.target.files); // Convert FileList to Array
    
    // Process each uploaded file
    files.forEach(file => {
      // Check if file is indeed an image
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        
        // When file is loaded, add it to images array
        reader.onload = (e) => {
          const newImage = {
            id: Date.now() + Math.random(), // Unique ID for each image
            name: file.name,
            url: e.target.result, // Base64 data URL for display (Claude)
            file: file // Keep reference to original file
          };

          // Add new image to images array
          setImages(prevImages => [...prevImages, newImage]);
        };
        
        // Read file as data URL (base64)
        reader.readAsDataURL(file);
      }
    });

    // Clear file input
    event.target.value = '';
  };

  // Function to remove an uploaded image
  const handleRemoveImage = (imageId) => {
    // Filter out image with specified ID
    setImages(images.filter(img => img.id !== imageId));
  };

  // Function to handle form submissions
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default form submission
    
    // Validate form before submitting
    if (!validateForm()) {
      return; // Stop if validation fails
    }
    
    // Create blog post data object
    const postData = {
      title: title.trim(),
      excerpt: excerpt.trim(),
      content: content.trim(),
      tags: tags,
      images: images
    };
    
    // Call the onSubmit function
    onSubmit(postData);
  };

  // Function to handle tag input key press (Enter to add tag)
  const handleTagKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault(); // Prevent form submission
      handleAddTag();
    }
  };

  return (
    <div className="blog-post-form-container">
      <form onSubmit={handleSubmit} className="blog-post-form">
        <h2>{initialData ? 'Edit Blog Post' : 'Create New Blog Post'}</h2>
        
        {/* Title Input */}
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

        {/* Excerpt Input */}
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

        {/* Content Input */}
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

        {/* Tags Section */}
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
          
          {/* Display current tags */}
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

        {/* Image Upload Section */}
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
          
          {/* Display uploaded images */}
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

        {/* Form Actions */}
        <div className="form-actions">
          <button type="submit" className="submit-btn">
            {initialData ? 'Update Post' : 'Create Post'}
          </button>
          <button type="button" onClick={onCancel} className="cancel-btn">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default BlogPostForm;
