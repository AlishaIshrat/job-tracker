# Job Application Tracker (MERN Stack)

A full-stack job application tracker built with **MongoDB, Express, React, and Node.js**.
Includes JWT authentication, full CRUD, search & filtering, a dashboard with stats, and
an animated "Deadline Alert" popup for applications with an approaching deadline.

## Project Structure

```
job-tracker/
├── backend/          # Node.js + Express + MongoDB API
│   ├── config/db.js
│   ├── models/User.js
│   ├── models/Application.js
│   ├── middleware/auth.js
│   ├── routes/auth.js
│   ├── routes/applications.js
│   ├── server.js
│   └── package.json
└── frontend/          # React (Vite) + Tailwind CSS
    ├── src/
    │   ├── api/axios.js
    │   ├── context/AuthContext.jsx
    │   ├── components/
    │   ├── pages/
    │   ├── App.jsx
    │   └── main.jsx
    └── package.json
```

## 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and set:
- `MONGO_URI` — your MongoDB connection string (local or MongoDB Atlas)
- `JWT_SECRET` — any long random string
- `CLIENT_URL` — the URL your frontend runs on (default: http://localhost:5173)

Run the backend:

```bash
npm run dev      # with nodemon (auto-restart)
# or
npm start
```

The API will run at `http://localhost:5000`.

## 2. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
```

`.env` should contain:
```
VITE_API_URL=http://localhost:5000/api
```

Run the frontend:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## 3. MongoDB

You need a running MongoDB instance. Options:
- **Local**: install MongoDB Community Server and use `mongodb://127.0.0.1:27017/job-tracker`
- **Cloud (recommended for portfolio/demo)**: create a free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas), then use the connection string it gives you as `MONGO_URI`.

## Features

- 🔐 JWT authentication (register/login) — each user only sees their own applications
- ➕ Add / ✏️ Edit / 🗑️ Delete job applications
- 🔄 Quick status change (Applied, Assessment, Interview, Offer, Rejected)
- 🔍 Search by company or position
- 🎯 Filter by status
- 📊 Dashboard stats: total, interviews, offers, rejections
- 🔔 **Deadline Alert popup** — auto-appears with a slide-in animation when a deadline
  is within 3 days, with "View Application" and "Dismiss" actions
- 💅 Responsive UI built with Tailwind CSS and Lucide icons

## API Endpoints

| Method | Endpoint                  | Description                         | Auth |
|--------|----------------------------|--------------------------------------|------|
| POST   | /api/auth/register         | Register a new user                  | No   |
| POST   | /api/auth/login            | Login                                 | No   |
| GET    | /api/applications          | List applications (search/filter)    | Yes  |
| GET    | /api/applications/stats    | Dashboard stats + upcoming deadlines | Yes  |
| GET    | /api/applications/:id      | Get single application               | Yes  |
| POST   | /api/applications          | Create application                   | Yes  |
| PUT    | /api/applications/:id      | Update application                   | Yes  |
| DELETE | /api/applications/:id      | Delete application                   | Yes  |

## Deployment Tips

- **Backend**: Render, Railway, or Fly.io (set env vars there)
- **Frontend**: Vercel or Netlify (set `VITE_API_URL` to your deployed backend URL)
- **Database**: MongoDB Atlas free tier
