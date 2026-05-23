# Pinora — Visual Discovery Platform

A full-stack visual discovery app where users can **sign up**, **log in**, **browse pins**, **create posts with images**, **like/save pins**, **view profiles**, and **follow other users**.

This README is written for reviewers and developers who need a clear overview of the app, tech stack, database design, and API endpoints.

---

## Table of Contents

1. [Application Overview](#application-overview)
2. [Features](#features)
3. [Tech Stack](#tech-stack)
4. [Project Structure](#project-structure)
5. [Database (MongoDB)](#database-mongodb)
6. [API Reference](#api-reference)
7. [Authentication](#authentication)
8. [Image Upload](#image-upload)
9. [Frontend Routes & Pages](#frontend-routes--pages)
10. [Environment Variables](#environment-variables)
11. [Installation & Running](#installation--running)
12. [Demo / Seed Content](#demo--seed-content)

---

## Application Overview

| Item | Details |
|------|---------|
| **App name** | Pinora |
| **Type** | Single Page Application (SPA) + REST API |
| **Frontend URL** | `http://localhost:5173` (default) |
| **Backend URL** | `http://localhost:5000` (default) |
| **API base path** | `/api` |

**How it works:**

- The **React frontend** (`client/`) handles UI, routing, and user interactions.
- The **Express backend** (`server/`) handles authentication, database operations, and file uploads.
- **MongoDB** stores users and posts.
- Uploaded images are saved on the server disk in `server/uploads/` and served at `/uploads/<filename>`.

---

## Features

| Feature | Description | Auth required |
|---------|-------------|---------------|
| User registration | Create account with username, email, password | No |
| User login | Log in with email and password | No |
| Browse feed | Masonry grid of pins with category filters | No |
| View pin details | Modal with full pin info | No |
| Create pin | Upload image + title, description, category | Yes |
| Like / unlike pin | Toggle like on a post | Yes |
| Save / unsave pin | Save pin to user's saved list | Yes |
| User profile | View user info, pin count, followers | No |
| Follow / unfollow | Follow another user | Yes |

---

## Tech Stack

### Frontend (`client/`)

| Technology | Purpose |
|------------|---------|
| **React 19** | UI library (JavaScript / JSX) |
| **Vite** | Build tool and dev server |
| **Tailwind CSS v4** | Styling |
| **React Router v7** | Client-side routing |
| **Axios** | HTTP requests to the API |
| **React Icons** | Icons (Feather set) |
| **Context API** | Auth state management |

### Backend (`server/`)

| Technology | Purpose |
|------------|---------|
| **Node.js** | Runtime |
| **Express 5** | REST API framework |
| **MongoDB** | Database |
| **Mongoose** | ODM (schema & models) |
| **JWT (jsonwebtoken)** | Authentication tokens |
| **bcryptjs** | Password hashing |
| **Multer** | Image file upload handling |
| **CORS** | Allow frontend to call API |
| **dotenv** | Environment variables |

### Database

| Technology | Purpose |
|------------|---------|
| **MongoDB Atlas** (or local MongoDB) | Document database |
| **Mongoose schemas** | `User` and `Post` collections |

> **Note:** Cloudinary is included in `server/config/cloudinary.js` for future use, but **current image uploads use local disk storage (Multer)**, not Cloudinary.

---

## Project Structure

```
pinora/
├── README.md                 # This file
├── client/                   # React frontend
│   ├── src/
│   │   ├── api/              # Axios API calls (auth, posts, users)
│   │   ├── components/       # UI components (layout, posts, auth, profile)
│   │   ├── constants/        # Routes, demo data, fallback images
│   │   ├── context/          # AuthContext (user + token state)
│   │   ├── hooks/            # useAuth, usePostActions
│   │   ├── pages/            # Home, Login, Register, Profile, CreatePost
│   │   ├── routes/           # AppRoutes
│   │   └── utils/            # Post helpers (normalize, categories, merge demo)
│   ├── .env.example
│   └── package.json
│
└── server/                   # Express backend
    ├── config/               # db.js, cloudinary.js
    ├── controllers/          # authController, postController, userController
    ├── middleware/           # authMiddleware (JWT), uploadMiddleware (Multer)
    ├── models/               # User.js, Post.js (Mongoose schemas)
    ├── routes/               # authRoutes, postRoutes, userRoutes
    ├── uploads/              # Uploaded pin images (created at runtime)
    ├── utils/                # generateToken.js
    ├── .env.example
    ├── server.js             # Entry point
    └── package.json
```

---

## Database (MongoDB)

MongoDB stores data in **collections**. This app uses two main collections: **users** and **posts**.

Both schemas use Mongoose `timestamps: true`, which automatically adds:

| Field | Type | Description |
|-------|------|-------------|
| `createdAt` | `Date` | Document creation time |
| `updatedAt` | `Date` | Last update time |

---

### Collection: `users`

**Model file:** `server/models/User.js`

| Field | MongoDB Type | Required | Default | Description |
|-------|--------------|----------|---------|-------------|
| `username` | `String` | Yes | — | Unique username (stored lowercase, trimmed) |
| `email` | `String` | Yes | — | Unique email (stored lowercase, trimmed) |
| `password` | `String` | Yes | — | Hashed password (bcrypt, min 6 chars) |
| `name` | `String` | No | `""` | Display name |
| `avatar` | `String` | No | `""` | Avatar image URL |
| `savedPosts` | `[ObjectId]` | No | `[]` | Array of Post `_id` references (saved pins) |
| `following` | `[ObjectId]` | No | `[]` | Array of User `_id` references (users this user follows) |
| `createdAt` | `Date` | Auto | — | Created timestamp |
| `updatedAt` | `Date` | Auto | — | Updated timestamp |

**Example user document (API response — password never returned):**

```json
{
  "_id": "665a1b2c3d4e5f6789012345",
  "username": "sarah",
  "email": "sarah@example.com",
  "name": "Sarah",
  "avatar": "",
  "savedPosts": ["665a1b2c3d4e5f6789012346"],
  "following": ["665a1b2c3d4e5f6789012347"],
  "createdAt": "2026-05-23T10:00:00.000Z",
  "updatedAt": "2026-05-23T10:00:00.000Z"
}
```

**Relationships:**

- `savedPosts[]` → references `posts._id`
- `following[]` → references `users._id`
- **Followers** are computed at query time: count of users whose `following` array contains this user's `_id`

---

### Collection: `posts`

**Model file:** `server/models/Post.js`

| Field | MongoDB Type | Required | Default | Description |
|-------|--------------|----------|---------|-------------|
| `title` | `String` | Yes | — | Pin title (trimmed) |
| `description` | `String` | No | `""` | Pin description (trimmed) |
| `category` | `String` | No | `"Home"` | Category label (e.g. Home, Food, Travel) |
| `imageUrl` | `String` | Yes | — | Full URL to the uploaded image |
| `imagePublicId` | `String` | No | `""` | Reserved for Cloudinary (not used currently) |
| `author` | `ObjectId` | Yes | — | Reference to `users._id` (post creator) |
| `likes` | `[ObjectId]` | No | `[]` | Array of User `_id` who liked this post |
| `createdAt` | `Date` | Auto | — | Created timestamp |
| `updatedAt` | `Date` | Auto | — | Updated timestamp |

**Example post document (with populated author):**

```json
{
  "_id": "665a1b2c3d4e5f6789012346",
  "title": "Minimal Scandinavian bedroom",
  "description": "Soft neutrals and natural light.",
  "category": "Home",
  "imageUrl": "http://localhost:5000/uploads/1716461234567-123456789.jpg",
  "imagePublicId": "",
  "author": {
    "_id": "665a1b2c3d4e5f6789012345",
    "username": "sarah",
    "name": "Sarah",
    "avatar": ""
  },
  "likes": ["665a1b2c3d4e5f6789012347"],
  "createdAt": "2026-05-23T11:00:00.000Z",
  "updatedAt": "2026-05-23T11:30:00.000Z"
}
```

**Relationships:**

- `author` → references `users._id`
- `likes[]` → references `users._id`

**Valid categories (frontend):** `Home`, `Food`, `Travel`, `Fashion`, `Art`

---

## API Reference

**Base URL:** `http://localhost:5000/api`

**Auth header (protected routes):**

```
Authorization: Bearer <JWT_TOKEN>
```

---

### Health Check

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/health` | No | Check if API is running |

**Response:**

```json
{ "status": "ok", "message": "Pinora API is running" }
```

---

### Auth APIs — `/api/auth`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/api/auth/register` | No | Register a new user |
| `POST` | `/api/auth/login` | No | Log in existing user |
| `GET` | `/api/auth/me` | Yes | Get current logged-in user |

#### `POST /api/auth/register`

**Request body (JSON):**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `username` | `String` | Yes | Unique username |
| `email` | `String` | Yes | Unique email |
| `password` | `String` | Yes | Min 6 characters |
| `name` | `String` | No | Display name (defaults to username) |

**Success response:** `201 Created`

```json
{
  "_id": "...",
  "username": "john",
  "email": "john@example.com",
  "name": "john",
  "avatar": "",
  "savedPosts": [],
  "following": [],
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

**Error responses:** `400` (validation / duplicate email or username), `500` (server error)

---

#### `POST /api/auth/login`

**Request body (JSON):**

| Field | Type | Required |
|-------|------|----------|
| `email` | `String` | Yes |
| `password` | `String` | Yes |

**Success response:** `200 OK` — same user object + `token` as register

**Error responses:** `401` (invalid credentials), `400` (missing fields)

---

#### `GET /api/auth/me`

**Auth:** Required (Bearer token)

**Success response:** `200 OK`

```json
{
  "_id": "...",
  "username": "john",
  "email": "john@example.com",
  "name": "john",
  "avatar": "",
  "savedPosts": [],
  "following": []
}
```

**Error responses:** `401` (no token / invalid token)

---

### Post APIs — `/api/posts`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/posts` | No | Get all posts (newest first) |
| `GET` | `/api/posts/:id` | No | Get one post by ID |
| `POST` | `/api/posts` | Yes | Create a new post (multipart form) |
| `POST` | `/api/posts/:id/like` | Yes | Like or unlike a post |
| `POST` | `/api/posts/:id/save` | Yes | Save or unsave a post |

#### `GET /api/posts`

**Success response:** `200 OK` — array of post objects (author populated with `username`, `name`, `avatar`)

---

#### `GET /api/posts/:id`

**URL param:** `id` — MongoDB ObjectId of the post

**Success response:** `200 OK` — single post object

**Error responses:** `404` (post not found)

---

#### `POST /api/posts`

**Auth:** Required

**Content-Type:** `multipart/form-data`

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `image` | `File` | Yes | Image file (PNG/JPG, max 5MB) |
| `title` | `String` | Yes | Post title |
| `description` | `String` | No | Post description |
| `category` | `String` | No | Defaults to `"Home"` |

**Success response:** `201 Created` — created post with populated author

**Error responses:** `400` (missing title or image), `401` (not logged in), `413` (file too large)

---

#### `POST /api/posts/:id/like`

**Auth:** Required

**What it does:** Toggles like — if user already liked, removes like; otherwise adds like.

**Success response:** `200 OK`

```json
{
  "message": "Post liked",
  "post": { /* updated post with likes array */ }
}
```

---

#### `POST /api/posts/:id/save`

**Auth:** Required

**What it does:** Toggles save — adds or removes post ID from the user's `savedPosts` array.

**Success response:** `200 OK`

```json
{
  "message": "Post saved",
  "savedPosts": ["665a1b2c3d4e5f6789012346"]
}
```

---

### User APIs — `/api/users`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/users/:username` | No | Get user profile by username |
| `POST` | `/api/users/:username/follow` | Yes | Follow or unfollow a user |

#### `GET /api/users/:username`

**URL param:** `username` — user's username (lowercase)

**Success response:** `200 OK`

```json
{
  "_id": "...",
  "username": "sarah",
  "name": "Sarah",
  "avatar": "https://i.pravatar.cc/150?u=sarah",
  "followers": 12,
  "following": 5,
  "pinCount": 3
}
```

**Error responses:** `404` (user not found)

---

#### `POST /api/users/:username/follow`

**Auth:** Required

**What it does:** Toggles follow — adds or removes target user from current user's `following` array.

**Success response:** `200 OK`

```json
{
  "message": "Followed user",
  "isFollowing": true,
  "followers": 13,
  "following": ["665a1b2c3d4e5f6789012347"]
}
```

**Error responses:** `400` (cannot follow yourself), `404` (user not found)

---

## Authentication

1. User registers or logs in → server returns a **JWT token**.
2. Frontend stores token in `localStorage` under key `token`.
3. Axios interceptor (`client/src/api/axios.js`) attaches the token to every request:

   ```
   Authorization: Bearer <token>
   ```

4. Protected backend routes use `protect` middleware (`server/middleware/authMiddleware.js`) which:
   - Reads the Bearer token
   - Verifies it with `JWT_SECRET`
   - Loads the user from MongoDB and attaches to `req.user`

---

## Image Upload

| Step | What happens |
|------|--------------|
| 1 | User selects image on Create Pin page |
| 2 | Frontend sends `FormData` with field name `image` |
| 3 | Multer saves file to `server/uploads/` |
| 4 | Server builds URL: `http://<host>/uploads/<filename>` |
| 5 | URL is stored in `post.imageUrl` |
| 6 | Images are served statically at `/uploads/*` |

**Limits:**

- Max file size: **5 MB**
- Allowed types: **image/** only (PNG, JPG, etc.)

---

## Frontend Routes & Pages

| Route | Page | Auth | Description |
|-------|------|------|-------------|
| `/` | Home | No | Explore feed with category filters and masonry grid |
| `/login` | Login | No | Log in form |
| `/register` | Register | No | Sign up form |
| `/profile/:username` | Profile | No | User profile, pins, follow button |
| `/create` | Create Post | Yes | Upload image and publish a pin |

**Frontend API layer:**

| File | Functions |
|------|-----------|
| `client/src/api/authApi.js` | `registerUser`, `loginUser`, `getMe` |
| `client/src/api/postApi.js` | `getPosts`, `getPostById`, `createPost`, `toggleLike`, `toggleSave` |
| `client/src/api/userApi.js` | `getUserProfile`, `toggleFollow` |

---

## Environment Variables

### Server (`server/.env`)

Copy from `server/.env.example`:

```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/pinora
JWT_SECRET=your_secret_key_here
CLIENT_URL=http://localhost:5173

# Optional — not used for uploads currently
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

| Variable | Required | Description |
|----------|----------|-------------|
| `PORT` | No | Server port (default: `5000`) |
| `MONGO_URI` | Yes | MongoDB connection string |
| `JWT_SECRET` | Yes | Secret key for signing JWT tokens |
| `CLIENT_URL` | No | Frontend URL for CORS (default: `http://localhost:5173`) |

### Client (`client/.env`)

Copy from `client/.env.example`:

```env
VITE_API_URL=http://localhost:5000/api
```

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_API_URL` | Yes | Backend API base URL |

---

## Installation & Running

### Prerequisites

- Node.js (v18+ recommended)
- MongoDB Atlas account **or** local MongoDB instance
- npm

### Step 1 — Clone and install

```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### Step 2 — Configure environment

```bash
# From project root
cp server/.env.example server/.env
cp client/.env.example client/.env
```

Edit `server/.env` with your MongoDB URI and JWT secret.

### Step 3 — Start backend

```bash
cd server
npm run dev
```

Server runs at: **http://localhost:5000**

Verify: **http://localhost:5000/api/health**

### Step 4 — Start frontend

Open a new terminal:

```bash
cd client
npm run dev
```

App runs at: **http://localhost:5173**

### Production build (frontend)

```bash
cd client
npm run build
npm run preview
```

---

## Demo / Seed Content

When the home page loads, the frontend merges **12 demo pins** (Unsplash images) with real API posts so the feed never looks empty for reviewers.

- Demo data file: `client/src/constants/dummyData.js`
- Merge logic: `client/src/utils/postHelpers.js` → `mergeWithDefaultPosts()`
- Demo pins are marked with `isDemo: true` — likes work locally; save requires a real post from the API

---

## Quick Reviewer Checklist

1. Start server → `GET /api/health` returns `{ status: "ok" }`
2. Open `http://localhost:5173` → home feed shows demo pins with images
3. Register a new account → redirected to home
4. Create a pin at `/create` → upload image, add title, publish
5. Like/save pins on home feed (requires login)
6. Visit `/profile/<username>` → see profile and user's pins
7. Follow another user from their profile page

---

## License

ISC (see individual `package.json` files)
