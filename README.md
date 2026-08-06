User Management System 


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
- Frontend reads `VITE_API_BASE_URL` from `.env`

API endpoints (implemented)
- GET /api/users — list users
- GET /api/users/:id — get user
- POST /api/users — create user (body: user object)
- PUT /api/users/:id — update user
- DELETE /api/users/:id — delete user
