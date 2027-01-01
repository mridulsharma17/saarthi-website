# Saarthi AI — Official Product Website

Official product website for **Saarthi AI**, an Android AI companion application.

## Project Structure

```
saarthi-website/
├── client/          # React + Vite + Tailwind CSS + Framer Motion
│   ├── public/      # Favicon, robots.txt, sitemap.xml
│   └── src/
│       ├── components/
│       ├── hooks/
│       ├── pages/
│       ├── App.jsx
│       └── main.jsx
└── server/          # Node.js + Express REST API
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── routes/
    └── server.js
```

## Local Development

1. **Start the Express backend:**
   ```bash
   cd server
   cp .env.example .env
   npm install
   npm run dev
   ```
   The API runs on `http://localhost:5000` with endpoints:
   - `GET /api/health`
   - `POST /api/contact`
   - `POST /api/delete-account`

2. **Start the React frontend:**
   ```bash
   cd client
   npm install
   npm run dev
   ```
   The frontend runs on `http://localhost:5173` and proxies `/api` requests to `http://localhost:5000`.

## Production Build

```bash
cd client
npm run build
```
