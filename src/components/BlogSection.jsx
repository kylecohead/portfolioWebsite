// BlogSection.jsx - Main blog section to manage blog posts
import { useState, useEffect } from 'react';
import './BlogSection.css';
import BlogPost from './BlogPost';
import BlogPostForm from './BlogPostForm';
import { getAllBlogPosts, addBlogPost, deleteBlogPost, updateBlogPost } from '../data/blogData';

function BlogSection() {
  // State management
  const [blogPosts, setBlogPosts] = useState([]);
  const [currentView, setCurrentView] = useState('list'); // 'list', 'create', 'edit'
  const [editingPost, setEditingPost] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Load blog posts
  useEffect(() => {
    const posts = getAllBlogPosts();
    setBlogPosts(posts);
  }, []);

  // Operations
  const handleCreatePost = (postData) => {
    try {
      const newPost = addBlogPost(postData);
      setBlogPosts([newPost, ...blogPosts]);
      setCurrentView('list');
    } catch (error) {
      console.error('Error creating blog post:', error);
    }
  };

  const handleDeletePost = (postId) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        const success = deleteBlogPost(postId);
        if (success) {
          setBlogPosts(blogPosts.filter(post => post.id !== postId));
        }
      } catch (error) {
        console.error('Error deleting blog post:', error);
      }
    }
  };

  const handleEditPost = (post) => {
    setEditingPost(post);
    setCurrentView('edit');
  };

  const handleUpdatePost = (postData) => {
    try {
      const updatedPost = updateBlogPost(editingPost.id, postData);
      if (updatedPost) {
        setBlogPosts(blogPosts.map(post =>
          post.id === editingPost.id ? updatedPost : post
        ));
        setCurrentView('list');
        setEditingPost(null);
      }
    } catch (error) {
      console.error('Error updating blog post:', error);
    }
  };

  // Simple filter helper
  const getFilteredPosts = () => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return blogPosts;
    return blogPosts.filter(p => {
      const tags = Array.isArray(p.tags) ? p.tags.join(' ') : '';
      const haystack = `${p.title || ''} ${p.excerpt || ''} ${p.content || ''} ${tags}`.toLowerCase();
      return haystack.includes(q);
    });
  };

  // Navigation
  const goToCreateView = () => setCurrentView('create');
  const goToListView = () => {
    setCurrentView('list');
    setEditingPost(null);
  };

  // Render different views based on current state
  const renderContent = () => {
    switch (currentView) {
      case 'create':
        return (
          <BlogPostForm
            onSubmit={handleCreatePost}
            onCancel={goToListView}
          />
        );

      case 'edit':
        return (
          <BlogPostForm
            onSubmit={handleUpdatePost}
            onCancel={goToListView}
            initialData={editingPost}
          />
        );

      case 'list':
      default: {
        const filteredPosts = getFilteredPosts();
        return (
          <>
            {/* Header */}
            <div className="blog-section-header">
              <h1 className="blog-section-title">GIT Bisect</h1>
              <p className="blog-section-subtitle">Welcome to my blog, it's a Web Dev project coded by me!</p>
              <div className="blog-section-actions">
                <button
                  onClick={goToCreateView}
                  className="create-post-btn"
                  aria-label="Create a new blog post"
                >
                  + Create New Post
                </button>
                <input
                  className="search-input"
                  type="text"
                  placeholder="Search blog posts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            {/* Content */}
            <div className="blog-section-content">
              {blogPosts.length === 0 ? (
                <div className="no-posts-message">
                  <p>No blog posts yet. Create your first post!</p>
                </div>
              ) : filteredPosts.length === 0 ? (
                <div className="no-match-message">
                  <p>No blog posts match your search.</p>
                </div>
              ) : (
                filteredPosts.map(post => (
                  <BlogPost
                    key={post.id}
                    post={post}
                    onDelete={handleDeletePost}
                    onEdit={handleEditPost}
                  />
                ))
              )}
            </div>
          </>
        );
      }
    }
  };

  return (
    <section className="blog-section">
      {renderContent()}
    </section>
  );
}

export default BlogSection;
