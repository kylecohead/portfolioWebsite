// blogData.js - Manages all blog post data and operations

// Initial blog posts data - simulates a database
export let blogPosts = [
  {
    id: 1, // Unique identifier for each post
    title: "Welcome to my Website",
    date: "August 5, 2025",
    excerpt: "An introduction to me and why this website exists",
    content: `I am an aspiring Data Engineer, which means I will one day be a qualified Electrical and Electronic Engineer, who specialises in Data (if all goes to plan).

I'm currently in my third year at Stellenbosch University and this website is the first project for a Web Development module (Computer Science 343) that I am taking this semester. The project focuses on front end development, using React and Vite.`,
    tags: ["Welcome", "Web Dev", "Engineering", "Blog", "Student"],
    images: [], // Array to store image URLs or paths
    createdAt: new Date("2025-08-05").toISOString()
  }
];

// Function to add new blog post
export const addBlogPost = (postData) => {
  // Create a new post object with auto-generated ID and timestamp
  const newPost = {
    id: Date.now(), // Simple ID generation using timestamp
    ...postData,
    date: new Date().toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    }),
    createdAt: new Date().toISOString()
  };
  
  // Add new post to beginning of array (newest at the top)
  blogPosts.unshift(newPost);
  
  // Return new post for confirmation
  return newPost;
};

// Function to get all blog posts
export const getAllBlogPosts = () => {
  // Return a copy of array to prevent direct mutation
  return [...blogPosts];
};

// Function to get specific blog post by ID
export const getBlogPostById = (id) => {
  // Find and return the post with the matching ID
  return blogPosts.find(post => post.id === parseInt(id));
};

// Function to update existing blog post
export const updateBlogPost = (id, updatedData) => {
  // Find the index of the post to update
  const index = blogPosts.findIndex(post => post.id === parseInt(id));
  
  if (index !== -1) {
    // Update the post while preserving the ID and creation date
    blogPosts[index] = {
      ...blogPosts[index],
      ...updatedData,
      id: parseInt(id), // ID can't change
      updatedAt: new Date().toISOString() // Add update timestamp
    };
    return blogPosts[index];
  }
  
  return null; // Return null if post not found
};

// Function to delete a blog post
export const deleteBlogPost = (id) => {
  // Filter out post with the matching ID
  const initialLength = blogPosts.length;
  blogPosts = blogPosts.filter(post => post.id !== parseInt(id));
  
  // Return true if post was deleted, false otherwise
  return blogPosts.length < initialLength;
};
