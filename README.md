# BlogApp — Full Stack Blogging Platform

A full-stack blogging platform built with React, Node.js, Express, and MongoDB.
Users can create, read, update, and delete blog posts, leave comments, and authenticate securely.

---

## Tech Stack

**Frontend**
- React (Vite)
- React Router DOM
- Axios
- Tailwind CSS

**Backend**
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication (Access + Refresh Tokens)
- bcryptjs

---

## Features

- User registration and login with JWT auth
- Access token + HTTP-only refresh token cookie
- Create, edit, delete blog posts (owner only)
- Comment on posts, delete own comments
- Pagination on home page
- Search posts by title
- Protected routes on frontend and backend
- Responsive UI with Tailwind CSS

---

## Folder Structure


blogapp/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── postController.js
│   │   │   └── commentController.js
│   │   ├── middleware/
│   │   │   └── authMiddleware.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Post.js
│   │   │   └── Comment.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── postRoutes.js
│   │   │   └── commentRoutes.js
│   │   └── utils/
│   │       └── generateTokens.js
│   ├── .env
│   └── server.js
│
└── frontend/
├── src/
│   ├── api/
│   │   └── axios.js
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── PostCard.jsx
│   │   └── CommentSection.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── PostDetail.jsx
│   │   ├── CreatePost.jsx
│   │   └── EditPost.jsx
│   ├── App.jsx
│   └── main.jsx
├── .env
└── index.html


---

## Getting Started

### Prerequisites
- Node.js v18+
- MongoDB Atlas account

---

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` folder:


MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_jwt_secret
JWT_REFRESH_SECRET=your_refresh_secret
ACCESS_TOKEN_EXPIRE=15m
REFRESH_TOKEN_EXPIRE=7d
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

Start the backend:

```bash
node server.js
```

---

### Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file in the `frontend` folder:

VITE_API_URL=http://localhost:5000/api


Start the frontend:

```bash
npm run dev
```

---

## API Endpoints

### Auth
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | /api/auth/register | Public | Register new user |
| POST | /api/auth/login | Public | Login user |
| POST | /api/auth/logout | Protected | Logout user |
| GET | /api/auth/me | Protected | Get logged in user |

### Posts
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | /api/posts | Public | Get all posts (paginated) |
| GET | /api/posts/:id | Public | Get single post |
| POST | /api/posts | Protected | Create post |
| PUT | /api/posts/:id | Protected | Update post (owner only) |
| DELETE | /api/posts/:id | Protected | Delete post (owner only) |

### Comments
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | /api/comments/:postId | Public | Get comments for a post |
| POST | /api/comments/:postId | Protected | Add comment |
| DELETE | /api/comments/:id | Protected | Delete comment (owner only) |

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | Secret for access tokens |
| JWT_REFRESH_SECRET | Secret for refresh tokens |
| ACCESS_TOKEN_EXPIRE | Access token expiry (15m) |
| REFRESH_TOKEN_EXPIRE | Refresh token expiry (7d) |
| PORT | Backend port (5000) |
| NODE_ENV | development or production |
| FRONTEND_URL | Frontend URL for CORS |
| VITE_API_URL | Backend API URL for frontend |

---

## Scripts

### Backend
```bash
node server.js        # start server
npm run dev           # start with nodemon
```

### Frontend
```bash
npm run dev           # start dev server
npm run build         # build for production
```

---

## License
MIT