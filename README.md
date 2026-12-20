# Backend: Express + MongoDB JWT API

REST API for the full-stack To-Do app. Frontend repo: https://github.com/D1PS0N/todo-auth-frontend

## Setup
1. `npm install`
2. Copy `.env.example` to `.env` and fill in the values:
   - `PORT` (default 3000)
   - `MONGO_URI` (MongoDB Atlas connection string, with a database name such as `todo-auth`)
   - `JWT_SECRET` (long random string used to sign and verify tokens)
3. Generate a secret:
   `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`
4. In Atlas, add your IP under Network Access.
5. `npm run dev`. The terminal should print "MongoDB connected successfully" and "Server running on port 3000".

## Endpoints
- POST /api/auth/register, POST /api/auth/login
- GET, POST /api/tasks
- PUT, DELETE /api/tasks/:id (all task routes need `Authorization: Bearer <token>`)

## Database proof
Collections `users` (bcrypt-hashed passwords) and `tasks` in the `todo-auth` database.
