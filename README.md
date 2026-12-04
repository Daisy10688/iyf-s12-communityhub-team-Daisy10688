<div align="center">

# 🌸 MamaCare

### Maternal and New Mothers Community Platform

[![Live Site](https://img.shields.io/badge/🌐_Live_Site-Visit-ff69b4?style=for-the-badge)](https://iyf-s12-communityhub-team-daisy1068.vercel.app/)
[![Live API](https://img.shields.io/badge/⚙️_Live_API-Health_Check-8a2be2?style=for-the-badge)](https://YOUR-API.onrender.com/api/health)

![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB_Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)
![Render](https://img.shields.io/badge/Render-46E3B7?style=flat-square&logo=render&logoColor=black)

</div>

---

## 🔗 Live Links

| | Link |
|---|---|
| 🌐 **Frontend** | https://iyf-s12-communityhub-team-daisy1068.vercel.app/ |
| ⚙️ **Backend API** | https://YOUR-API.onrender.com |
| 💚 **Health check** | https://YOUR-API.onrender.com/api/health |

> 📦 Repository: `iyf-s12-communityhub-team-Daisy10688`
>
> ⏳ The API runs on a free Render plan, so the first request after a quiet period can take up to a minute to wake up.

---

## 💖 Project Overview

MamaCare is a maternal and child health community platform designed to support pregnant women and new mothers. The platform aims to provide a supportive digital space where mothers can connect, share experiences, access relevant information, and interact with other members of the community.

## 🎯 Objectives

- 🤝 Create a supportive community for pregnant women and new mothers.
- 👤 Enable users to create and manage personal profiles.
- 📝 Allow members to create, share, and interact with community posts.
- 💬 Support discussions through comments.
- 📱 Provide a responsive and accessible user experience.

## ✨ Core Features

| Feature | Description |
|---|---|
| 🔐 **User Authentication** | Register and log in securely with JWT |
| 👤 **User Profiles** | View and edit your profile |
| 📰 **Community Posts and Feed** | Create, read, update and delete posts |
| 💬 **Comments and Discussions** | Join discussions on any post |
| 📱 **Responsive User Interface** | Works on phones, tablets and desktops |

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| 🎨 **Frontend** | React, Vite, React Router, JavaScript, CSS |
| ⚙️ **Backend** | Node.js, Express.js, MongoDB Atlas with Mongoose |
| 🔒 **Security** | JSON Web Tokens, bcryptjs, CORS, dotenv |
| 🚀 **Deployment** | Vercel (frontend), Render (backend) |

## 📁 Project Structure

The project is organized into separate frontend and backend directories to support modular development and maintainability.

```
iyf-s12-communityhub-team-Daisy10688/
├── frontend/     # React + Vite application
├── backend/      # Express API
├── docs/
└── scripts/
```

- `frontend/` – React + Vite application
- `backend/` – Express API. See the [backend guide](backend/README.md) for setup, scripts and API details.

---

## 🚀 Getting Started

### 📋 Prerequisites

- Node.js installed
- A MongoDB Atlas connection string

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Daisy10688/iyf-s12-communityhub-team-Daisy10688.git
cd iyf-s12-communityhub-team-Daisy10688
```

### 2️⃣ Set up the backend

```bash
cd backend
npm install
cp .env.example .env
```

Open `backend/.env` and fill in your own values:

| Variable | Description |
|---|---|
| `PORT` | Port the API runs on (default `5000`) |
| `CLIENT_URL` | Allowed frontend address(es) for CORS, separated by commas |
| `MONGODB_URI` | Your MongoDB Atlas connection string |
| `JWT_SECRET` | A long random string used to sign tokens |

Start the API:

```bash
npm run dev
```

✅ The API runs at http://localhost:5000. Check http://localhost:5000/api/health.

### 3️⃣ Set up the frontend

Open a **second terminal**:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

`frontend/.env` contains:

```
VITE_API_URL=http://localhost:5000/api
```

✅ The app runs at http://localhost:5173.

> 🔒 `.env` files are git-ignored and never committed. Only the `.env.example` files are.

---

## ☁️ Deployment

| Part | Platform | Environment variables |
|---|---|---|
| 🎨 Frontend | Vercel | `VITE_API_URL` = `https://YOUR-API.onrender.com/api` |
| ⚙️ Backend | Render | `PORT`, `CLIENT_URL` (the Vercel address), `MONGODB_URI`, `JWT_SECRET` |

Secrets are stored in each platform's environment settings, not in the code.

---

## 📡 API Endpoints

**Base URL:** `https://YOUR-API.onrender.com` (local: `http://localhost:5000`)

🔑 Routes marked **Auth: Yes** need the header `Authorization: Bearer <token>`.

### 💚 Health
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/health` | No | Check that the API is running |

### 🔐 Authentication
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | No | Create a new account |
| `POST` | `/api/auth/login` | No | Log in and receive a token |
| `GET` | `/api/auth/me` | Yes | Get the logged-in user |

### 👤 Profiles
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/profile/me` | Yes | Get your profile |
| `PATCH` | `/api/profile/me` | Yes | Update your profile |

### 📰 Posts
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/posts` | No | Get all posts |
| `POST` | `/api/posts` | Yes | Create a post |
| `PUT` | `/api/posts/:id` | Yes | Update a post |
| `DELETE` | `/api/posts/:id` | Yes | Delete a post |

### 💬 Comments
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/posts/:postId/comments` | No | Get comments on a post |
| `POST` | `/api/posts/:postId/comments` | Yes | Add a comment |
| `PATCH` | `/api/comments/:commentId` | Yes | Update a comment |
| `DELETE` | `/api/comments/:commentId` | Yes | Delete a comment |

---

## 👩‍👩‍👧‍👦 Team

This project is developed collaboratively by a seven-member team.

| Name | GitHub | Responsibility |
|---|---|---|
| 👑 Daisy | [Daisy10688](https://github.com/Daisy10688) | Project Lead, Authentication |
| 🌷 Syanda & Shaniz | [syanda2020](https://github.com/syanda2020), [Samcodex-405](https://github.com/Samcodex-405) | User Profiles |
| ⚙️ Shaniz | [Samcodex-405](https://github.com/Samcodex-405) | Express Backend and Posts API |
| 📰 Faith | [fairyfaithy](https://github.com/fairyfaithy) | Community Feed and Create Post UI |
| 💬 Chris | [Wesala-crypto](https://github.com/Wesala-crypto) | Comments Backend API |
| 📱 Caroline | [carlyne](https://github.com/carlyne) | Comments UI and Responsive Design |
| 🧩 Denis | [dennismungai55](https://github.com/dennismungai55) | Application Layout, Integration Testing and Deployment Support |

---

## 📌 Project Status

✅ MVP complete and deployed, built as part of the **IYF Season 12** programming project.

<div align="center">

Made with 💗 by the MamaCare team

</div>