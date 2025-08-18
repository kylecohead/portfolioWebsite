// blogData.js - Manages all blog post data and operations

// Initial blog posts data - simulates a database
export let blogPosts = [
  {
    id: 1,
    title: "Welcome to my Website",
    date: "August 5, 2025",
    excerpt: "An introduction to the website author (me) and why this website exists",
    content: "I am an aspiring Data Engineer, which means I will one day be a qualified Electrical and Electronic Engineer, who specialises in Data (if all goes to plan). I'm currently in my third year at Stellenbosch University and this website is the first project for a Web Development module (Computer Science 343) that I am taking this semester. The project focuses on front end development, using React and Vite.",
    tags: ["Welcome", "Web Dev", "Engineering", "Blog", "Student"],
    images: [],
    createdAt: new Date("2025-08-05").toISOString(),
    author: "author",
    authorName: "Kyle Cohead"
  }
];

// Add new blog post
export const addBlogPost = (postData, currentUser) => {
  const newPost = {
    id: Date.now(),
    ...postData,
    date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
    createdAt: new Date().toISOString(),
    author: currentUser?.username || 'anonymous',
    authorName: currentUser?.displayName || 'Anonymous User'
  };
  blogPosts.unshift(newPost);
  return newPost;
};

// Get all blog posts (filtered by author)
export const getAllBlogPosts = (authorFilter) => {
  if (authorFilter) {
    return blogPosts.filter(post => post.author === authorFilter);
  }
  return [...blogPosts];
};

// Update existing blog post (only if user owns it)
export const updateBlogPost = (id, updatedData, currentUser) => {
  const index = blogPosts.findIndex(post => post.id === parseInt(id));
  if (index !== -1) {
    const post = blogPosts[index];
    // Check if current user owns this post (should never happen)
    if (post.author !== currentUser?.username) {
      throw new Error('You can only edit your own posts');
    }
    
    blogPosts[index] = {
      ...blogPosts[index],
      ...updatedData,
      id: parseInt(id),
      updatedAt: new Date().toISOString()
    };
    return blogPosts[index];
  }
  return null;
};

// Delete a blog post (only if user owns it)
export const deleteBlogPost = (id, currentUser) => {
  const postIndex = blogPosts.findIndex(post => post.id === parseInt(id));
  if (postIndex === -1) return false;
  
  const post = blogPosts[postIndex];
  // Check if current user owns this post (should never have to check)
  if (post.author !== currentUser?.username) {
    throw new Error('You can only delete your own posts');
  }
  
  blogPosts.splice(postIndex, 1);
  return true;
};
