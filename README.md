# Login and Registration

A React (Vite) client and Express API backed by MySQL. Authentication uses
short-lived JWTs in an HttpOnly cookie; passwords are stored as bcrypt hashes.

## Project structure

```text
backend/
  database/login_register_db.sql
  src/
    config/db.js
    controllers/authController.js
    middleware/authMiddleware.js
    routes/authRoutes.js
    utils/token.js
    utils/validation.js
  server.js
  .env.example
frontend/
  src/
    components/
    context/AuthContext.jsx
    pages/
    services/authService.js
  .env.example
```

## Requirements

- Node.js 20.19+ (or 22.12+) and npm
- MySQL 8.0+
- VS Code (optional, for the editor workflow)

## Database setup

Start MySQL, then execute `backend/database/login_register_db.sql` in MySQL
Workbench or the MySQL command-line client. From PowerShell, for example:

```powershell
Get-Content -Raw backend\database\login_register_db.sql | mysql -u root -p
```

The script creates `login_register_db` and the required `users` table. It is
safe to run again; it does not delete existing data.

## Configure and run

1. In `backend`, create `.env` from `.env.example` if needed, then set the
   MySQL connection values. Replace `JWT_SECRET` with a private random value
   of at least 32 characters. Keep `.env` local; it is ignored by Git.
2. In `frontend`, copy `.env.example` to `.env` only if you need to change the
   API URL. Its default is `http://localhost:3000/api`.
3. Open the repository root in VS Code. Open two integrated terminals:

   ```powershell
   cd backend
   npm install
   npm run dev
   ```

   ```powershell
   cd frontend
   npm install
   npm run dev
   ```

4. Open the local URL printed by Vite (normally `http://localhost:5173`).

The API checks its MySQL connection and required JWT secret at startup. The
development client origin defaults to `http://localhost:5173`; update
`CLIENT_ORIGIN` if Vite uses another origin. In production, serve both
applications over HTTPS so the auth cookie is marked secure.

## API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Validate input, hash the password, and create the user |
| `POST` | `/api/auth/login` | Verify credentials and set the HttpOnly auth cookie |
| `GET` | `/api/auth/profile` | Return the authenticated user's database profile |
| `POST` | `/api/auth/logout` | Clear the auth cookie |

All user lookup and insertion queries use MySQL prepared statements. The
`remember me` option extends the cookie/JWT lifetime to seven days; otherwise
the browser session cookie expires after eight hours. Registration requires
an 8-character password (maximum 72 bytes, matching bcrypt's input limit).

## Checks

Run the frontend lint and production build:

```powershell
cd frontend
npm run lint
npm run build
```

Run backend validation tests:

```powershell
cd backend
npm test
```
