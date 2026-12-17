# ICHgram — Full-Stack Social Media Web Application

**ICHgram** is a modern, full-stack social networking web application inspired by Instagram. Built with the **MERN stack** (MongoDB, Express.js, React, Node.js) and **Socket.IO**, it delivers a responsive user experience with real-time messaging, live notifications, dynamic feed updates, and seamless modal-based navigation.

---

## Key Features

* **Authentication & Authorization**: Secure user registration, login, and session persistence using **JWT (JSON Web Tokens)** and protected client-side routing.
* **Interactive News Feed & Explore**: Browse posts from users, like/unlike publications with instant UI updates, and add real-time comments.
* **Post Management (CRUD)**: Create new posts with image uploads, edit captions, and delete publications with automatic cascading cleanup of associated comments and notifications.
* **User Profiles & Social Graph**: View user profiles, follow/unfollow other users, edit personal profile details (bio, website, avatar), and search users in real time with debounced queries and persistent recent search history.
* **Real-Time Direct Messaging**: Two-column chat interface powered by **Socket.IO**, supporting instant message delivery, conversation history, and direct chat initiation from user profiles.
* **Real-Time Notifications**: Live push notifications for likes, comments, and new followers via WebSockets, complete with read-status tracking and direct navigation to the referenced post or profile.
* **Unified Modal-Based UX**: Smooth, layout-shift-free navigation utilizing React Router's nested `Outlet` architecture for post details, search drawers, notifications, and messaging.

---

## Tech Stack

### Frontend

* **React** (Hooks, Functional Components)
* **React Router v6** (Nested routing, `Outlet` modals, `useNavigate`, `useParams`)
* **Socket.IO Client** (Real-time bidirectional event handling)
* **CSS Modules** (Scoped, responsive styling without layout shifts)
* **Vite** (Fast build tool and development server)

### Backend

* **Node.js & Express.js** (RESTful API architecture)
* **MongoDB & Mongoose** (Schema modeling, indexing, population, cascading deletes)
* **Socket.IO** (Authenticated WebSocket rooms per user ID)
* **JSON Web Tokens (JWT) & bcrypt** (Stateless auth & password hashing)

---

## Preview

| Project cover |
| :---: | :---: |
| ![Cover](./docs/screenshots/feed.png) |

| Home Feed & Post-details | Real-Time Direct Messages |
| :---: | :---: |
| ![Home Feed](./docs/screenshots/post-details.png) | ![Direct Messages](./docs/screenshots/messages.png) |

| Live Notifications Drawer | User Profile |
| :---: | :---: |
| ![Notifications](./docs/screenshots/notifications.png) | ![User Profile](./docs/screenshots/profile.png) |

---

## Project Structure

```text
ichgram/
├── backend/
│   ├── config/          # Database connection setup (MongoDB)
│   ├── middleware/      # JWT authentication middleware
│   ├── models/          # Mongoose schemas (User, Post, Comment, Message, Notification)
│   ├── routes/          # REST API endpoints (auth, users, posts, messages, notifications)
│   ├── socket.js        # Socket.IO server configuration & event handlers
│   └── index.js         # HTTP & Express server entry point
└── frontend/
    ├── src/
    │   ├── assets/      # Icons and static media
    │   ├── components/  # Reusable UI components & modals (Sidebar, SearchModal, MessagesModal, etc.)
    │   ├── pages/       # Route views (Home, Profile, ProfileEdit, PostDetail, Login, Register)
    │   ├── socket.js    # Socket.IO client singleton & lifecycle helpers
    │   └── App.jsx      # Application routing & protected routes
    └── package.json
```

---

## Getting Started

### Prerequisites

* **Node.js** (v18+ recommended)
* **MongoDB** (Local instance or MongoDB Atlas connection string)

### 1. Clone the repository

```bash
git clone https://github.com/your-username/ichgram.git
cd ichgram
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
PORT=4321
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_jwt_key
```

Start the backend server:

```bash
npm run dev
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Open your browser and navigate to `http://localhost:5173`.

---

## Architecture Highlights

* **Hybrid HTTP + WebSocket Server**: Express handles standard CRUD operations and media uploads, while sharing the underlying Node `http.Server` instance with Socket.IO for low-latency messaging and notifications.
* **JWT-Authenticated Sockets**: Socket connections validate the user's JWT during the handshake and assign each socket to a private room named after their `userId`, ensuring targeted and secure real-time event delivery.
* **Data Integrity**: Deleting a post automatically cleans up orphaned `Comment` documents and `Notification` records in MongoDB.