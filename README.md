# Dynamic Multi-User Portfolio Web Application

A modern, responsive web application built with React and Vite. This project serves as a dynamic portfolio platform featuring simulated user authentication, full CRUD functionality for a blog system, and state-driven UI rendering based on the active user session.

This was an individual project completed for Computer Science 343 at Stellenbosch University.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 (Hooks, Context API) |
| Build Tool | Vite 7+ |
| Styling | CSS3 (Custom properties, animations, dark/light theme) |
| Auth | Simulated client-side authentication via Context API |
| Image Handling | Base64 data URL encoding (no backend required) |

---

## Features

- Multi-user authentication with isolated data scoping per user
- Profile section displaying photo, personal summary, and post-graduation plans
- Education section listing academic qualifications, modules, and results
- Experience and skills section for technical and soft skills
- Full blog system with create, read, update, and delete functionality
- Blog post image attachments and tag support
- Search bar for filtering posts by keyword
- Date-based sorting and tag-based filtering of blog posts
- Profile photo upload and profile summary editing (authenticated users only)
- Dark and light mode toggle with persistent CSS variable theming
- Responsive, mobile-first layout across all device sizes

---

## Core Technical Details

### State Management and Authentication

A custom `AuthContext` manages global authentication state and user sessions across the application. A conditional rendering system injects user-specific data into the Education, Experience, and content components based on the active session. All blog posts and profile data are strictly scoped to their respective authors, ensuring no data leaks between users.

### UI and UX Engineering

- Scroll-driven animated timeline built using the Intersection Observer API for performance-friendly viewport detection
- Auto-hiding navigation bar that responds to scroll direction to maximise screen real estate
- Responsive, mobile-first layout that adapts fluidly across mobile, tablet, and desktop breakpoints
- Dark and light mode toggle that updates global CSS custom properties at the root level

### Performance and Content

- Lazy loading applied to all images to reduce initial load times
- Client-side image uploads handled via Base64 data URL conversion, removing the need for a backend file server
- No external component libraries used; all UI components were built from scratch

---

## Getting Started

### Prerequisites

- Node.js 24 or later
- npm 11 or later

### Running the Application

Dependencies are managed via the provided Makefile.

| Command | Description |
|---|---|
| `make install` | Install all Node dependencies |
| `make run` | Start the local development server |

Once running, the application is available at:

```
http://localhost:5173/
```

---
