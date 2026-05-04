# Copilot / AI Agent Instructions for LexiConnect 🧭

## Quick overview
- Monorepo-style project with two main parts:
  - **Frontend:** React + Vite app at `lexiconnect/` (React 19, `vite` dev server). Routes live in `src/App.jsx`.
  - **Backend:** Express + MongoDB API at `lexiconnect-backend/` (uses `dotenv`, `mongoose`, `jsonwebtoken`).

## How to run (developer flows) 🔧
- Frontend (from `lexiconnect/`):
  - Install: `npm install`
  - Dev: `npm run dev` (Vite, HMR)
  - Build: `npm run build`
  - Preview build: `npm run preview`
  - Lint: `npm run lint` (ESLint config in `eslint.config.js`)
- Backend (from `lexiconnect-backend/`):
  - Install: `npm install`
  - Dev: `npm run start` (runs `nodemon app.js`)
  - Server expects environment variables in `lexiconnect-backend/.env` (sample present)

## Environment & configuration ⚙️
- Backend `.env` (sample file present):
  - `MONGO_URL` — default: `mongodb://localhost:27017/lexi-connect`
  - `JWT_SECRET` — default: `supersecretsecret`
- Frontend currently uses hard-coded backend URLs in places (see examples below); there is no API proxy configured.

## Auth & API patterns (important!) 🔐
- API base: `http://localhost:8080` (backend) with auth endpoints under `/auth`:
  - `POST /auth/signup` — signup
  - `POST /auth/login` — login
- Client examples (see `src/Components/Auth/`):
  - Signup: `axios.post('http://localhost:8080/auth/signup', {...})` (`Client_Signup.jsx`)
  - Login: `axios.post('http://localhost:8080/auth/login', {...})` (`Login.jsx`)
  - On login, token saved to `localStorage` under key `token`:
    - `localStorage.setItem('token', res.data.token)`
    - Client decodes token via: `JSON.parse(atob(token.split('.')[1]))`

> NOTE (gotcha): The backend signs the JWT as `JWT.sign({id: user._id}, JWT_SECRET)` but the auth middleware expects `decodedToken.userId`. This mismatch will make `req.userId` undefined — watch this when adding protected routes or user lookups.

## Project structure & conventions 📁
- Frontend:
  - `src/Components/` — feature grouped components (e.g., `Auth`, `LandingPage`, `Messages`)
  - `src/Pages/` — page-level components mapped in `src/App.jsx` (routes)
  - `src/Context/` — React Contexts used app-wide:
    - `Authswitching.jsx` — login/signup toggle
    - `LoginContext.jsx` — `isLogin` boolean
    - `UserContext.jsx` — `usercontext` (name/email)
  - Public assets: `public/images/` used directly by `<img src="/images/..." />`
- Backend:
  - `app.js` — server bootstrap and Mongoose connect
  - `Routes/auth.js`, `controller/auth.js`, `Models/auth.js`, `Middleware/auth.js`

## Linting & code style 🧼
- ESLint is configured in `eslint.config.js`; run `npm run lint` in `lexiconnect/`.
- Rule highlights: `no-unused-vars` ignores vars matching `^[A-Z_]` (useful for global constants).

## Tests & CI ❗
- There are currently **no tests** or CI workflows present; add tests if adding features that need verification.

## Common edits & where to look 🔎
- Change API base URL: search for `http://localhost:8080` (used in `src/Components/Auth/*`). Prefer centralizing in `.env` if you plan to change per environment.
- Add protected routes: inspect `lexiconnect-backend/Middleware/auth.js` and fix payload key mismatch (`id` vs `userId`) before using `req.userId`.
- Add new pages: update routes in `src/App.jsx` and create matching components under `src/Pages`.

## Safety & minimal assumptions for agents ✅
- Don't assume a proxy or CI exists; communicate required local ports (`8080` backend, default Vite port 5173).
- Preserve existing code semantics; point out the JWT mismatch when you propose or implement auth changes.

---
If anything here is unclear or you'd like a different focus (e.g., front-end only, or adding tests/CI examples), tell me which section to expand and I'll iterate. ✅
