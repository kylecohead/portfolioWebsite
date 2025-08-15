// BlogSection.jsx - Main blog section to manage blog posts
import { useState, useEffect } from 'react';
import './BlogSection.css';
import BlogPost from './BlogPost';
import BlogPostForm from './BlogPostForm';
import { useAuth } from '../context/AuthContext';
import { getAllBlogPosts, addBlogPost, deleteBlogPost, updateBlogPost } from '../data/blogData';

function BlogSection() {
  const { isAuthenticated } = useAuth();
  // State management
  const [blogPosts, setBlogPosts] = useState([]);
  const [currentView, setCurrentView] = useState('list'); // 'list', 'create', 'edit'
  const [editingPost, setEditingPost] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTags, setSelectedTags] = useState([]); // tag filters
  const [sortOrder, setSortOrder] = useState('newest'); // 'newest first' | 'oldest first'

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

  // All unique tags (kept stable by sorting) – recompute when posts change
  const allTags = [...new Set(blogPosts.flatMap(p => Array.isArray(p.tags) ? p.tags : []))]
    .sort((a, b) => a.localeCompare(b));

  const toggleTag = (tag) => {
    setSelectedTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
  };

  const clearTags = () => setSelectedTags([]);

  // Filter + sort helper (search, tags, then date order)
  const getFilteredPosts = () => {
    const q = searchQuery.trim().toLowerCase();
    let filtered = blogPosts.filter(p => {
      // Search check
      if (q) {
        const tagsStr = Array.isArray(p.tags) ? p.tags.join(' ') : '';
        const haystack = `${p.title || ''} ${p.excerpt || ''} ${p.content || ''} ${tagsStr}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      // Tag filter check (all selected present)
      if (selectedTags.length) {
        const postTags = (p.tags || []).map(t => t.toLowerCase());
        const allPresent = selectedTags.every(t => postTags.includes(t.toLowerCase()));
        if (!allPresent) return false;
      }
      return true;
    });

    // Sort by createdAt
    filtered = [...filtered].sort((a, b) => {
      const aTime = a.createdAt ? Date.parse(a.createdAt) : Date.parse(a.date || 0);
      const bTime = b.createdAt ? Date.parse(b.createdAt) : Date.parse(b.date || 0);
      if (sortOrder === 'newest') return bTime - aTime;
      return aTime - bTime;
    });
    return filtered;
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
                {isAuthenticated ? (
                  <button
                    onClick={goToCreateView}
                    className="create-post-btn"
                    aria-label="Create a new blog post"
                  >
                    + Create New Post
                  </button>
                ) : (
                  <span className="login-inline-hint">Login to create posts</span>
                )}
                <input
                  className="search-input"
                  type="text"
                  placeholder="Search blog posts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <select
                  aria-label="Sort posts by date"
                  className="search-input blog-sort-select"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                >
                  <option value="newest">Sort posts: Newest first</option>
                  <option value="oldest">Sort posts: Oldest first</option>
                </select>
              </div>
              {allTags.length > 0 && (
                <div className="tag-filter-bar" aria-label="Tag filters">
                  {allTags.map(tag => {
                    const active = selectedTags.includes(tag);
                    return (
                      <button
                        type="button"
                        key={tag}
                        className={`blog-tag tag-filter ${active ? 'active' : ''}`}
                        onClick={() => toggleTag(tag)}
                        aria-pressed={active}
                      >
                        {tag}
                      </button>
                    );
                  })}
                  {selectedTags.length > 0 && (
                    <button
                      type="button"
                      className="clear-tags-btn"
                      onClick={clearTags}
                      aria-label="Clear selected tag filters"
                    >
                      Clear Tags
                    </button>
                  )}
                </div>
              )}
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
                    onDelete={isAuthenticated ? handleDeletePost : undefined}
                    onEdit={isAuthenticated ? handleEditPost : undefined}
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
