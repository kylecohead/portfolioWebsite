# Dynamic Multi-User Portfolio Web Application

A modern, responsive web application built with React and Vite. This project serves as a dynamic portfolio platform featuring simulated user authentication, full CRUD functionality for a blog system, and state-driven UI rendering based on the active user session.

### Technical Stack
* **Framework:** React 19 (Hooks, Context API)
* **Build Tool:** Vite 4
* **Styling:** Modern CSS3 (Custom properties, CSS animations, Dark/Light theme toggle)
* **Architecture:** Component-based UI with decoupled data layers

## Core Technical Features

### 1. State Management & Authentication
* Implemented a custom `AuthContext` to manage global authentication state and user sessions.
* Engineered a conditional rendering system where the active user session dictates the data injected into the Education, Experience, and Additional content components.
* Features isolated user data scoping, ensuring profiles and blog posts are restricted to their respective authors.

### 2. Advanced UI & UX Engineering
* Designed a scroll-driven animated timeline using the Intersection Observer API for performance-friendly viewport detection.
* Built an auto-hiding navigation bar that responds to scroll direction to maximize screen real estate.
* Implemented responsive, mobile-first design principles ensuring fluid layout adaptation across all device sizes.
* Engineered a seamless dark/light mode toggle that updates global CSS variables.

### 3. Performance & Content Optimization
* **Image Handling:** Implemented lazy loading for images to reduce initial load times and improve Lighthouse performance metrics.
* **Data Encoding:** Utilized Base64 data URL conversion for client-side image uploads, allowing users to embed images directly into blog posts without requiring a separate backend file server.

## Architecture Overview
The application follows a clean, modular structure separating presentation, state, and data:
```text
src/
├── components/      # Reusable UI components (Modals, Forms, Navigation, Sections)
├── context/         # React Context providers (AuthContext)
├── data/            # Simulated backend data and CRUD operations
├── App.jsx          # Root application layout and routing logic
└── index.css        # Global CSS variables and base styles
