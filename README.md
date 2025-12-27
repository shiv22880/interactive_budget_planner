# Interactive Budget Planner

Full-stack budget planner with session-based auth, Express/MongoDB API, and React + Tailwind UI.

## Prerequisites
- Node.js 18+
- MongoDB running locally (or connection string)

## Setup
1) Install backend
```bash
cd backend
npm install
```
2) Install frontend
```bash
cd ../frontend
npm install
```

## Environment variables (backend)
Create `backend/.env` with:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/budget_planner
SESSION_SECRET=supersecretkey
CLIENT_URL=http://localhost:5173
```

## Run
Terminal 1:
```bash
cd backend
npm run dev
```
Terminal 2:
```bash
cd frontend
npm run dev
```
Frontend: http://localhost:5173 (proxied API to http://localhost:5000)

## Features
- Register/login/logout with bcrypt + express-session (Mongo store)
- Budget set per month/year
- Expense CRUD (add/list/delete)
- Totals, remaining balance, category breakdown, pie chart
- Suggestions when overspending and savings tips
- Dark mode toggle

## API (prefix `/api`)
- `POST /auth/register` {name,email,password}
- `POST /auth/login` {email,password}
- `POST /auth/logout`
- `GET /auth/me`
- `GET /budget?month=&year=`
- `POST /budget` {month,year,amount}
- `GET /expense?month=&year=`
- `POST /expense` {title,amount,category,date}
- `DELETE /expense/:id`

## Notes
- CORS allows `CLIENT_URL` with credentials; axios uses `withCredentials`.
- Sessions stored in Mongo via `connect-mongo`.
- Tailwind configured with dark mode class toggle.

