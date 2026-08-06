Frontend (Vite + React + Tailwind)

Quick start

```bash
cd frontend
npm install
# optionally set VITE_API_BASE_URL in .env (see .env.example)
npm run dev
```

Notes
- Tailwind is configured via `tailwind.config.js` and `postcss.config.js`.
- API calls use `src/services/api.js` and `src/services/userService.js`.
- During development the frontend expects the backend API at `http://localhost:5000/api` by default.
