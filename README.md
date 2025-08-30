# Portfolio Website - Computer Science 343 Project 1

A modern, responsive personal portfolio website built with React and Vite. This project showcases a frontend only web development featuring user authentication, blog functionality, and a user interface with page animations and a device responsive design.

## Project Description

This portfolio website demonstrates advanced frontend web development skills through:

- **Multi-user authentication system** with login/logout functionality
- **User-specific content sections** with personalised education, experience/skills, and additional accomplishments
- **Dynamic blog platform** where users can create, edit, and delete posts
- **Responsive design** that adapts to all screen sizes
- **Interactive UI elements** including scroll-driven animations and smooth transitions
- **User profile management** with editable personalised content and photo uploads
- **Modern CSS architecture** with dark/light mode support

The website uses React for component-based architecture, Vite for fast development and building, and implements a complete authentication system with user-scoped data management.

## Project Structure

```
25964917-rw343-project1/
├── Code/                      # All project code files
│   ├── public/
│   │   ├── profile-photo.jpg       # Default profile image
│   │   ├── *.png                   # Company logos and project images
│   │   └── *.pdf                   # Transcripts and certificates
│   ├── src/
│   │   ├── components/            # React components
│   │   │   ├── BlogPost.jsx      # Individual blog post display
│   │   │   ├── BlogPostForm.jsx  # Blog post creation/editing form
│   │   │   ├── BlogSection.jsx   # Main blog functionality
│   │   │   ├── Education.jsx     # Education with animated timeline
│   │   │   ├── Experience.jsx    # Work experience cards
│   │   │   ├── LoginForm.jsx     # User login form
│   │   │   ├── LoginModal.jsx    # Login modal dialog
│   │   │   ├── Navigation.jsx    # Top navigation bar
│   │   │   ├── Profile.jsx       # User profile management
│   │   │   ├── Projects.jsx      # Projects
│   │   │   └── Additional.jsx    # Additional content
│   │   ├── context/
│   │   │   └── AuthContext.jsx   # Authentication state management
│   │   ├── data/
│   │   │   ├── blogData.js       # Blog post operations and storage
│   │   │   ├── userData.js       # User profile data management
│   │   │   ├── educationData.js  # User specific education content
│   │   │   ├── experienceData.js # User specific work experience and skills
│   │   │   └── additionalData.js # User specific projects, awards, certifications
│   │   ├── App.jsx               # Main application component
│   │   ├── main.jsx              # Application entry point
│   │   ├── App.css               # Global styles
│   │   └── index.css             # Base CSS styles
│   ├── eslint.config.js          # ESLint configuration
│   ├── vite.config.js            # Vite configuration
│   ├── package.json              # Dependencies and scripts
│   ├── Makefile                  # Build automation
│   ├── index.html                # HTML entry point
│   └── .gitignore                # Git ignore
└── README.md                     # Project documentation
```

## How to Run the Makefile

**For Teaching Assistants:** This project uses a Makefile to simplify dependency installation and local development. The `node_modules` folder is excluded from the repository and must be installed locally.

### Required Commands for TAs

1. **Install Dependencies** (Required first step)
   ```bash
   make install
   ```
   This installs all npm dependencies locally. The `node_modules` folder is not included in the repository.

2. **Start Development Server**
   ```bash
   make dev
   ```
   Starts the Vite development server at `http://localhost:5173`

### All Available Make Commands

```bash
make help      # Display all available commands
make install   # Install all npm dependencies (REQUIRED FIRST)
make dev       # Start the development server
make build     # Build the project for production
make clean     # Remove node_modules and dist folders
```

### Quick Setup for teaching assistants

```bash
# Navigate to project directory
cd 25964917-rw343-project1

# Navigate to Code directory
cd Code

# Install dependencies (this creates node_modules locally)
make install

# Start the development server
make dev
```

**Important:** The `node_modules` directory is gitignored and not pushed to GitLab. You must run `make install` first to download dependencies.

## User Authentication & Multi-User Content

The website features a multi user system where Education, Experience, and Additional sections display personalised content based on the logged-in user. Blog posts and profiles are also user-specific.

### Demo Accounts

| Username | Password | Profile Theme | 
|----------|----------|---------------|
| `author` | `klc` | Website Author | 
| `user1` | `pass1` | Demo Chef | 
| `user2` | `pass2` | Demo Artist | 

### Content Behaviour
- **When logged out:** Shows author's content in all sections and shows all blog posts (read-only)
- **When logged in:** Each user sees their personalised content sections, profile, and blog posts (profile and posts editable)

All users are hardcoded demo accounts; user registration functionality is intentionally not supported (not required).

## Technologies Used

- **React 19.1.0** - Frontend framework
- **Vite 4.6.0** - Build tool and development server
- **CSS3** - Styling with custom properties and animations

## Key Features

### **Multi-User Content System**
- **User-Specific Sections:** Education, Experience, and Additional sections display different content based on the logged-in user
- **Data Structure:** Separate data files (`educationData.js`, `experienceData.js`, `additionalData.js`) manage content for each user
- **Seamless Switching:** Content updates automatically when users log in/out

### **Interactive Components**
- **Auto-hiding Navigation:** Disappears on scroll down, reappears on scroll up
- **Animated Timeline:** Education section with scroll driven animations and progress tracking
- **Blog Functionality:** Filter by tags, sort by date, search, optional photo upload, edit/delete by author
- **Profile Management:** Users can edit profile photo, interests, and plans after graduation
- **Responsive Design:** All sections adapt to different screen sizes with hover feedback
- **Dark/Light Mode:** Toggle included in navigation bar

### **User Management**
- **Authentication System:** Login/logout functionality with user session management
- **Content Scoping:** All user data (profile, blog posts, content sections) isolated per logged-in user

## AI Development Assistance

This project utilised Claude AI assistance for the following development aspects:
### **Animation and UI Design**
- **Timeline Animation:** Claude provided guidance on creating the education timeline with scroll-driven animations, including intersection observer implementation and smooth CSS transitions
- **Navigation Behaviour:** Assisted with implementing the auto-hiding navigation bar that disappears when scrolling down and reappears when scrolling up for a better user experience

### **Content Management**
- **Blog Post Formatting:** Claude helped implement proper line break formatting for blog post content, ensuring text displays with correct paragraph structure

### **Image Optimisation**
- **Lazy Loading Implementation:** Claude recommended and helped implement lazy loading for images to improve website performance, ensuring images only load when they're about to be viewed by the user
- **Base64 Data URLs:** Provided guidance on implementing Base64 data URL conversion for uploaded blog images, allowing users to add images directly to blog posts without requiring a separate file server

### **Technical Implementation**
- **Responsive Design:** Guidance on creating adaptive layouts that work across all device sizes
- **Markdown Format:** Guidance on how to correctly format the README and generated the project structure

---

**Author:** Kyle Cohead  
**Course:** Computer Science 343 - Web Development  
**Institution:** Stellenbosch University  
**Year:** 2025