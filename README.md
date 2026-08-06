User Management System (scaffold)

Minimal full-stack scaffold for a User Management Dashboard.

Folders
- backend/: Express + Mongoose API
- frontend/: Vite + React + Tailwind frontend

Quick start

1) Backend

```bash
cd backend
npm install
# create a .env file (see .env.example) with MONGODB_URI
npm run dev
```

2) Frontend

```bash
cd frontend
npm install
npm run dev
```

Notes
- Backend API base: `http://localhost:5000/api`
- Frontend reads `VITE_API_BASE_URL` from `.env` (see `frontend/.env.example`).

API endpoints (implemented)
- GET /api/users — list users
- GET /api/users/:id — get user
- POST /api/users — create user (body: user object)
- PUT /api/users/:id — update user
- DELETE /api/users/:id — delete user

Project phases implemented
- Phase 1: scaffold and folder structure
- Phase 2: backend models and CRUD APIs
- Phase 3: frontend pages, routing, and form UI (local dev fallback)
- Phase 4: frontend wired to backend APIs
- Phase 5: polish & docs (this file)

Run both locally
- Start the backend first (it exposes the API). Then start the frontend.

Environment
- Backend: `MONGODB_URI`, optional `PORT`
- Frontend: `VITE_API_BASE_URL` (optional — defaults to http://localhost:5000/api)

If you want a single command to run both locally, run them in separate terminals or use a task runner (not included to keep the project minimal).

If you'd like, I can add small npm scripts or a `dev` script to the root to run both concurrently.
