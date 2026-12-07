# Smart Electricity Optimizer

Full-stack starter project:
- Frontend: React + Vite + Recharts
- Backend: Node.js + Express
- Database: MySQL
- Authentication: JWT

> The reference Render website could not be inspected from this chat, so this package provides a complete, responsive electricity-optimization dashboard with a clean modern design. Share screenshots if you need an exact visual recreation.

## Requirements
- Node.js 18+
- MySQL 8+
- VS Code

## 1. Create the database
Open MySQL Workbench, open `database/schema.sql`, and execute the whole file.
It creates the `smart_electricity_optimizer` database and required tables.

## 2. Configure the backend
Open a terminal in VS Code:

```bash
cd backend
npm install
```

Copy `.env.example` to `.env`, then update the MySQL username/password and JWT secret.

Example:
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=smart_electricity_optimizer
JWT_SECRET=replace_this_with_a_long_random_secret
```

Start the backend:
```bash
npm run dev
```
API health check: http://localhost:5000/api/health

## 3. Configure the frontend
Open a second VS Code terminal:

```bash
cd frontend
npm install
npm run dev
```
Open the URL Vite prints, usually http://localhost:5173

## 4. Create an account
Use the Register link in the app. Registering creates your user account. Log in to access the dashboard.

## Main API routes
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/dashboard/summary` (JWT required)
- `GET /api/appliances` (JWT required)
- `POST /api/appliances` (JWT required)
- `DELETE /api/appliances/:id` (JWT required)
- `GET /api/usage?month=YYYY-MM` (JWT required)
- `POST /api/usage` (JWT required)

## Electricity calculation
Daily kWh = (Watts × Quantity × Hours per day) / 1000
Monthly kWh = Daily kWh × 30
Estimated bill = Monthly kWh × tariff per kWh

This is an estimate. Actual utility bills can include slab rates, fixed charges, taxes, and other fees. Set your local tariff in the dashboard.

## Troubleshooting
- `mysql is not recognized`: use MySQL Workbench, or add the MySQL `bin` directory to Windows PATH.
- `ECONNREFUSED`: make sure MySQL Server is running and `.env` values are correct.
- `Access denied for user`: verify `DB_USER` and `DB_PASSWORD`.
- `Cannot find module`: run `npm install` inside both `backend` and `frontend`.
- Port in use: change `PORT` in backend `.env`, and update `VITE_API_URL` in `frontend/.env`.

## Deployment overview
Deploy the backend as a Node web service and the frontend as a static site. Use a hosted MySQL database. Set environment variables in the hosting dashboard; never upload `.env` or passwords to GitHub.
