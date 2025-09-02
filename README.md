# Day4 Lab Mongo Project (Updated)

## Features
- CRUD User (update, delete) — RBAC (admin/user)
- CRUD Post + image upload (posts only)
- Login & Signup (JWT)
- Authentication (protect) & RestrictTo (admin/user)
- Create First Admin (endpoint: POST /api/v1/auth/seed-admin with header x-admin-seed-key)
- MVC + Joi validation
- Rate Limit
- Static /uploads for post images

## Quick Start
```bash
npm install
npm run dev
```

## ENV
See `.env` for variables. Important:
- `MONGO_URI`
- `JWT_SECRET`
- `JWT_EXPIRES_IN` (default 7d)
- `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_SEED_KEY`

## Endpoints (high level)
- `POST /api/v1/auth/signup`
- `POST /api/v1/auth/login`
- `GET  /api/v1/auth/me` (Bearer token)

- `GET  /api/v1/users` (admin)
- `GET  /api/v1/users/:id` (owner/admin)
- `PUT  /api/v1/users/:id` (owner/admin)
- `DELETE /api/v1/users/:id` (owner/admin)

- `GET  /api/v1/posts`
- `GET  /api/v1/posts/:id`
- `POST /api/v1/posts` (auth, form-data: title, content, image[file])
- `PATCH /api/v1/posts/:id` (auth, form-data optional fields)
- `DELETE /api/v1/posts/:id` (auth)
