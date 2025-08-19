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

The application uses React for component based architecture, Vite for fast development and building, and implements a complete authentication system with user scoped data management. Content sections (Education, Experience, Additional) display different information based on the logged-in user, with the author's content shown by default when no one is logged in.

## Project Structure

```
25964917-rw343-project1/
├── public/
│   ├── profile-photo.jpg       # Default profile image
│   ├── *.png                   # Company logos and project images
│   └── *.pdf                   # Transcripts and certificates
├── src/
│   ├── components/            # React components
│   │   ├── BlogPost.jsx      # Individual blog post display
│   │   ├── BlogPostForm.jsx  # Blog post creation/editing form
│   │   ├── BlogSection.jsx   # Main blog functionality
│   │   ├── Education.jsx     # Education with animated timeline
│   │   ├── Experience.jsx    # Work experience cards
│   │   ├── LoginForm.jsx     # User login form
│   │   ├── LoginModal.jsx    # Login modal dialog
│   │   ├── Navigation.jsx    # Top navigation bar
│   │   ├── Profile.jsx       # User profile management
│   │   ├── Projects.jsx      # Projects showcase
│   │   └── Additional.jsx    # Additional content section
│   ├── context/
│   │   └── AuthContext.jsx   # Authentication state management
│   ├── data/
│   │   ├── blogData.js       # Blog post operations and storage
│   │   ├── userData.js       # User profile data management
│   │   ├── educationData.js  # User specific education content
│   │   ├── experienceData.js # User specific work experience and skills
│   │   └── additionalData.js # User specific projects, awards, certifications
│   ├── App.jsx               # Main application component
│   ├── main.jsx              # Application entry point
│   ├── App.css               # Global styles
│   └── index.css             # Base CSS styles
├── eslint.config.js          # ESLint configuration
├── vite.config.js            # Vite configuration
├── package.json              # Dependencies and scripts
├── Makefile                  # Build automation
├── index.html                # HTML entry point
└── README.md                 # Project documentation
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

### Quick Setup for TAs

```bash
# Navigate to project directory
cd 25964917-rw343-project1

# Install dependencies (this creates node_modules locally)
make install

# Start the development server
make dev
```

**Important:** The `node_modules` directory is gitignored and not pushed to GitLab. You must run `make install` first to download dependencies.

## User Authentication & Multi-User Content

The website features a multi user system with different content for each user. The Profile, Blog, Education, Experience/skills, and Additional sections display personalised content based on who is logged in. When no one is logged in, all blog posts are displayed (with a "by" message).

### Demo Accounts

| Username | Password | Profile Theme | 
|----------|----------|---------------|
| `author` | `klc` | Website Author | 
| `user1` | `pass1` | Demo Chef | 
| `user2` | `pass2` | Demo Artist | 

### Content Behaviour
- **When logged out:** Shows author's complete profile and content in all sections, and all blog posts. Nothing is editable and no blog posts can be created
- **When logged in:** Each user sees their personalised profile (editable), content sections, and thier own blog posts (can edit and create blog posts)

## Technologies Used

- **React 19.1.0** - Frontend framework
- **Vite 4.6.0** - Build tool and development server
- **CSS3** - Styling with custom properties and animations
- **ESLint** - Code quality and consistency

## Key Features

### **Multi User Content System**
- **User-Specific Sections:** Education, Experience/skills, and Additional sections display different content based on the logged-in user
- **Fallback Content:** Author's content is shown by default when no user is logged in
- **Data Structure:** Separate data files (`educationData.js`, `experienceData.js`, `additionalData.js`) manage content for each user
- **Seamless Switching:** Content updates automatically when users log in/out

### **Interactive Components**
- **Auto-hiding Navigation:** Disappears on scroll down, reappears on scroll up
- **Animated Timeline:** Education section with scroll driven animations and progress tracking
- **Responsive Layouts:** All sections adapt to different screen sizes
- **Component Hover:** Hovering over buttons gives visual feedback, and changes cursor to pointer to indicate that element can be interacted with
- **Blog Posts:** Can be filtered by existing tags, can be sorted by publish date, are searchable, include optional photo upldoad, and can be eddited/deleted by the post author
- **Content Sections:** Incorporate element load in animations and support document URL's
- **Light/dark Mode:** Toggle included in navigation bar, beside login/logout button
- **Profile Editing:** Logged in users can edit thier profile photo, interests, and plans after graduation, using the button at the bottom of thier profile (only visible when loged in)


### **User Management**
- **Authentication System:** Login/logout functionality with user session management
- **Profile Editing:** Users can edit their profile information and change thei profile photo
- **Blog Management:** Create, edit, and delete blog posts scoped to logged-in user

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
- **Markdown Format:** Guidance on how to correctly format the Read Me, and generated the project structure

---

**Author:** Kyle Cohead  
**Course:** Computer Science 343 - Web Development  
**Institution:** Stellenbosch University  
**Year:** 2025