// BlogSection.jsx - Main blog section to manage blog posts
import { useState, useEffect } from 'react';
import './BlogSection.css';
import BlogPost from './BlogPost';
import BlogPostForm from './BlogPostForm';
import { getAllBlogPosts, addBlogPost, deleteBlogPost } from '../data/blogData';

function BlogSection() {
  // State management for blog posts and user interface
  const [blogPosts, setBlogPosts] = useState([]); // Array of all blog posts
  const [showCreateForm, setShowCreateForm] = useState(false); // Toggle for create form visibility
  const [isLoading, setIsLoading] = useState(true); // Loading state

  // Load blog posts
  useEffect(() => {
    // Simulate loading delay (maybe not nessecary, definitely not in production)
    setTimeout(() => {
      const posts = getAllBlogPosts(); // Get all posts
      setBlogPosts(posts);
      setIsLoading(false);
    }, 500);
  }, []);

  // Function to handle creating a new blog post
  const handleCreatePost = (postData) => {
    try {
      // Add the new post to the data storage
      const newPost = addBlogPost(postData);
      
      // Update local state with new post
      setBlogPosts(prevPosts => [newPost, ...prevPosts]);

      // Hide create form
      setShowCreateForm(false);
      
      // console.log('Blog post created successfully!', newPost); // Success message for debug
    } catch (error) {
      console.error('Error creating blog post:', error); // Would show error messahe to user if real
    }
  };

  // Function to handle deleting a blog post
  const handleDeletePost = (postId) => {
    // Confirm deletion with user
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        // Delete from data storage
        const success = deleteBlogPost(postId);
        
        if (success) {
          // Update local state by removing deleted post
          setBlogPosts(prevPosts => prevPosts.filter(post => post.id !== postId));
          // console.log('Blog post deleted successfully!');
        }
      } catch (error) {
        console.error('Error deleting blog post:', error); // Would show error message to user if real
      }
    }
  };

  // Function to cancel form creation
  const handleCancelCreate = () => {
    setShowCreateForm(false);
  };

  // Show loading state
  if (isLoading) {
    return (
      <section className="blog-section">
        <div className="blog-section-header">
          <h1 className="blog-section-title">GIT Bisect</h1>
          <p className="blog-section-subtitle">Welcome to my blog, it's a Web Dev project coded by me!</p>
        </div>
        <div className="loading-message">Loading blog posts...</div>
      </section>
    );
  }

  // Show create form if user clicked "Create New Post"
  if (showCreateForm) {
    return (
      <section className="blog-section">
        <BlogPostForm 
          onSubmit={handleCreatePost}
          onCancel={handleCancelCreate}
        />
      </section>
    );
  }

  // Main blog section
  return (
    <section className="blog-section">
      {/* Blog section header */}
      <div className="blog-section-header">
        <h1 className="blog-section-title">GIT Bisect</h1>
        <p className="blog-section-subtitle">Welcome to my blog, it's a Web Dev project coded by me!</p>
        
        {/* Create new post button */}
        <button 
          onClick={() => setShowCreateForm(true)}
          className="create-post-btn"
          aria-label="Create a new blog post"
        >
          + Create New Post
        </button>
      </div>
      
      {/* Blog posts */}
      <div className="blog-section-content">
        {blogPosts.length === 0 ? (
          // Show message when no posts exist
          <div className="no-posts-message">
            <p>No blog posts yet. Create your first post!</p>
          </div>
        ) : (
          // Render all blog posts
          blogPosts.map(post => (
            <BlogPost 
              key={post.id}
              post={post}
              onDelete={handleDeletePost}
            />
          ))
        )}
      </div>
    </section>
  );
}

export default BlogSection;
