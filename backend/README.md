Backend (Express + Mongoose)

Quick start

```bash
cd backend
npm install
# copy .env.example to .env and set MONGODB_URI
npm run dev
```

Environment
- `MONGODB_URI` - MongoDB connection string
- `PORT` - optional, defaults to 5000

API
- Base: `/api`
- Endpoints: GET/POST/PUT/DELETE `/api/users`

Notes
- Uses `express-validator` for server-side validation.
- Error responses return `{ message: string }` or `{ errors: [...] }` for validation failures.
