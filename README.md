# EngineerHub (Braintree-style Build)

Production-oriented frontend + backend setup:

- Frontend: React + Vite + React Router
- Backend: Node.js + Express + JWT + MongoDB (Mongoose)
- Ops: Docker, CI workflow, Vercel config, Atlas-ready env setup

## Local Development

### 1) Frontend

```bash
npm install
npm run dev
```

Create `.env` from `.env.example`:

```env
VITE_API_BASE_URL=http://localhost:4000/api
```

### 2) Backend

```bash
npm install --prefix backend
npm run dev --prefix backend
```

Create `backend/.env` from `backend/.env.example` and fill:

```env
MONGODB_URI=...
JWT_ACCESS_SECRET=...
JWT_REFRESH_SECRET=...
```

## Key API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/refresh`
- `POST /api/auth/forgot-password`
- `POST /api/auth/reset-password`
- `POST /api/contact` (public contact submit)
- `GET /api/leads` (manager/admin)
- `PATCH /api/leads/:id/status` (manager/admin)
- `GET /api/content` (manager/admin)
- `PUT /api/content` (admin)
- `GET /api/observability/metrics` (manager/admin)

## Deployment Targets

- Frontend: Vercel (config in `vercel.json`)
- Backend: Vercel serverless Node target (config in `backend/vercel.json`) or any Node host
- Database: MongoDB Atlas

## Quality Gates

```bash
npm run lint
npm run lint --prefix backend
npm run build
```
