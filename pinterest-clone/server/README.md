# Pinora — Backend API

Simple Express + MongoDB API with JWT auth.

## Setup

```bash
cp .env.example .env
npm install
npm run dev
```

## API Endpoints

### Auth

| Method | Route | Auth | Description |
| ------ | ----- | ---- | ----------- |
| POST | `/api/auth/register` | No | Create account |
| POST | `/api/auth/login` | No | Log in |
| GET | `/api/auth/me` | Yes | Get current user |

**Register body:**
```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "secret123",
  "name": "John Doe"
}
```

**Login body:**
```json
{
  "email": "john@example.com",
  "password": "secret123"
}
```

Send token in header: `Authorization: Bearer YOUR_TOKEN`

### Posts

| Method | Route | Auth | Description |
| ------ | ----- | ---- | ----------- |
| GET | `/api/posts` | No | Get all posts |
| GET | `/api/posts/:id` | No | Get one post |
| POST | `/api/posts` | Yes | Create post |
| POST | `/api/posts/:id/like` | Yes | Like / unlike |
| POST | `/api/posts/:id/save` | Yes | Save / unsave |

**Create post body:**
```json
{
  "title": "My pin",
  "description": "Optional description",
  "imageUrl": "https://example.com/image.jpg"
}
```

## Folder structure

```
server/
├── config/         # Database connection
├── controllers/    # Route logic
├── middleware/     # JWT auth
├── models/         # Mongoose schemas
├── routes/         # API routes
├── utils/          # Helpers (JWT)
└── server.js       # Entry point
```
