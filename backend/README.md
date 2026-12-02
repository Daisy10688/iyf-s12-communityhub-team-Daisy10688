# MamaCare Backend

Express API for the MamaCare community platform.

## Tech

Node.js, Express, MongoDB Atlas (Mongoose), JWT, dotenv, CORS.

## Setup

1. `cd backend`
2. `npm install`
3. Copy `.env.example` to `.env` and fill in your own values:
   - `PORT`: server port (default 5000)
   - `MONGODB_URI`: your MongoDB Atlas connection string
   - `JWT_SECRET`: a long random string, shared privately with the team
   - `CLIENT_URL`: frontend address(es), separated by commas if more than one
     (default `http://localhost:5173,http://127.0.0.1:5173`)
4. `npm run dev`
5. Open `http://localhost:5000/api/health`. You should see:

```json
{ "success": true, "message": "MamaCare API is running" }
```

Never commit `.env`. It holds private credentials and is ignored by Git.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the server and restarts on file changes |
| `npm start` | Starts the server normally |

## Folder Structure

```
backend/
├── app.js               Express app: middleware, routes, error handlers
├── server.js            Entry point: loads .env and starts the server
├── package.json         Dependencies and scripts
├── package-lock.json    Exact dependency versions
├── .env.example         Template of required environment variables
├── .gitignore           Files Git ignores (.env, node_modules)
├── README.md            This guide
├── config/
│   └── db.js            MongoDB Atlas connection
├── models/              Data shapes
│   ├── User.js
│   ├── Post.js
│   └── Comment.js
├── controllers/         The logic behind each route
│   ├── authController.js
│   ├── postController.js
│   └── commentController.js
├── routes/              URLs mapped to controllers
│   ├── authRoutes.js
│   ├── postRoutes.js
│   └── commentRoutes.js
└── middleware/
    └── AuthMiddleware.js   protect: checks the login token
```

## API Response Format

- Posts and comments: success is `{ "success": true, "data": ... }`.
- Authentication: success returns `user` and `token` next to `success`.
- Errors always use `{ "success": false, "message": "..." }`.

## Authentication

Protected requests send the login token in this header:

```
Authorization: Bearer YOUR_TOKEN
```

Get a token by registering or logging in. Tokens last 7 days.

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/api/auth/register` | Create an account, returns `user` and `token` | No |
| POST | `/api/auth/login` | Log in, returns `user` and `token` | No |
| GET | `/api/auth/me` | Get the logged-in user | Yes |

## Endpoints

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/api/health` | Check the API is running | No |
| GET | `/api/posts` | List posts, newest first | No |
| POST | `/api/posts` | Create a post | Yes |
| PUT | `/api/posts/:id` | Edit your own post | Yes |
| DELETE | `/api/posts/:id` | Delete your own post | Yes |

### Posts API

**Post fields**

| Field | Details |
|---|---|
| `content` | Required text, trimmed, maximum 1000 characters |
| `topic` | Required, exactly one of `Pregnancy`, `New Mothers`, `Parenting` |
| `author` | Set by the server from the login token. A client cannot choose it. Returned as `{ "_id", "name" }` |
| `createdAt` | Set when the post is created |
| `updatedAt` | Changes when the post is edited. A post counts as edited when `updatedAt` is later than `createdAt` |

**GET /api/posts**: no login needed. Returns `200`:

```json
{
  "success": true,
  "data": [
    {
      "_id": "66a1b2c3d4e5f6a7b8c9d0e1",
      "content": "Any tips for the first trimester?",
      "topic": "Pregnancy",
      "author": { "_id": "66a1b2c3d4e5f6a7b8c9d0e2", "name": "Amina" },
      "createdAt": "2026-12-01T09:30:00.000Z"
    }
  ]
}
```

**POST /api/posts**: login required. Send:

```json
{ "content": "Any tips for the first trimester?", "topic": "Pregnancy" }
```

Returns `201` with `{ "success": true, "data": { the new post } }`.

**PUT /api/posts/:id**: login required, author only. Send `content`, `topic` or both:

```json
{ "content": "Edited text" }
```

Returns `200` with `{ "success": true, "data": { the updated post } }`.

**DELETE /api/posts/:id**: login required, author only. Returns `200`:

```json
{ "success": true, "message": "Post deleted" }
```

Deleting a post also deletes its comments.

**Error responses**

| Status | When | Example message |
|---|---|---|
| 400 | Empty content, content over 1000 characters, topic not allowed, nothing to update, malformed id | `Topic must be one of: Pregnancy, New Mothers, Parenting` |
| 401 | No token, invalid token or expired token | `Not authorized, no token provided` |
| 403 | Editing or deleting a post that belongs to someone else | `You can only edit your own posts` |
| 404 | Post does not exist, or unknown route | `Post not found` |

### Comments API

| Method | Endpoint | Description | Auth | Status |
|---|---|---|---|---|
| GET | `/api/posts/:postId/comments` | Retrieve comments for a post | No | Done |
| POST | `/api/posts/:postId/comments` | Create a comment on a post | Yes | Pending auth integration |
| PATCH | `/api/comments/:commentId` | Update your own comment | Yes | Pending auth integration |
| DELETE | `/api/comments/:commentId` | Delete your own comment | Yes | Pending auth integration |

**Comment fields:**
- `content`: Required comment text (maximum 1000 characters).
- `post`: Reference to the post being commented on.
- `author`: Reference to the user who created the comment.

The API uses MongoDB timestamps (`createdAt` and `updatedAt`).

