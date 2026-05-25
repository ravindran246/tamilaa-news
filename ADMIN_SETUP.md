# Tamilaa News Admin Setup

## Install

```bash
npm install
```

## Environment

Create `.env.local`:

```bash
MONGODB_URI=mongodb+srv://USER:PASSWORD@cluster.mongodb.net/tamilaa-news
ADMIN_USERNAME=admin
ADMIN_PASSWORD=change-this-password
ADMIN_SESSION_SECRET=replace-with-at-least-32-random-characters
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Run

```bash
npm run dev
```

Open:

- Public site: `http://localhost:3000`
- Admin login: `http://localhost:3000/admin/login`

## Admin Features

- Secure signed cookie session authentication
- Protected `/admin/*` routes
- Article create, edit, delete
- Draft and published status
- Tamil rich text editor
- Thumbnail URL or local image preview
- Category selection
- Auto slug generation
- Read time calculation
- Breaking news add, remove, and active toggle

## API Routes

- `GET /api/news`
- `GET /api/news/[slug]`
- `GET /api/breaking`
- `POST /api/admin/auth/login`
- `POST /api/admin/auth/logout`
- `GET /api/admin/articles`
- `POST /api/admin/articles`
- `GET /api/admin/articles/[id]`
- `PUT /api/admin/articles/[id]`
- `DELETE /api/admin/articles/[id]`
- `GET /api/admin/breaking`
- `POST /api/admin/breaking`
- `PUT /api/admin/breaking/[id]`
- `DELETE /api/admin/breaking/[id]`

## Vercel

Add the same environment variables in Vercel Project Settings before deploying.
