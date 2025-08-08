// blogData.js - Manages all blog post data and operations

// Initial blog posts data - simulates a database
export let blogPosts = [
  {
    id: 1,
    title: "Welcome to my Website",
    date: "August 5, 2025",
    excerpt: "An introduction to me and why this website exists",
    content: `I am an aspiring Data Engineer, which means I will one day be a qualified Electrical and Electronic Engineer, who specialises in Data (if all goes to plan).

I'm currently in my third year at Stellenbosch University and this website is the first project for a Web Development module (Computer Science 343) that I am taking this semester. The project focuses on front end development, using React and Vite.`,
    tags: ["Welcome", "Web Dev", "Engineering", "Blog", "Student"],
    images: [],
    createdAt: new Date("2025-08-05").toISOString()
  }
];

// Add new blog post
export const addBlogPost = (postData) => {
  const newPost = {
    id: Date.now(),
    ...postData,
    date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
    createdAt: new Date().toISOString()
  };
  blogPosts.unshift(newPost);
  return newPost;
};

// Get all blog posts
export const getAllBlogPosts = () => [...blogPosts];

// Update existing blog post
export const updateBlogPost = (id, updatedData) => {
  const index = blogPosts.findIndex(post => post.id === parseInt(id));
  if (index !== -1) {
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

// Delete a blog post
export const deleteBlogPost = (id) => {
  const initialLength = blogPosts.length;
  blogPosts = blogPosts.filter(post => post.id !== parseInt(id));
  return blogPosts.length < initialLength;
};
