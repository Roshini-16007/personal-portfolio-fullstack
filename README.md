# Personal Portfolio — Full Stack

A responsive React portfolio with an Express API and MongoDB database.

## Features
- Home, About, Skills, Projects and Contact sections
- Projects loaded from MongoDB through the Express API
- Contact form saves messages to MongoDB
- Responsive layout and mobile navigation
- Resume and social links are easy to configure
- API health endpoint

## Requirements
- Node.js 18+
- MongoDB local installation or a MongoDB Atlas connection string

## 1. Configure the backend
```bash
cd server
cp .env.example .env
```
Edit `server/.env` and set `MONGODB_URI`. For MongoDB Atlas, paste your database connection string.

Install and start:
```bash
npm install
npm run seed
npm run dev
```
The API runs at `http://localhost:5000`.

## 2. Start the frontend
Open a second terminal:
```bash
cd client
npm install
npm run dev
```
Open the local URL printed by Vite (usually `http://localhost:5173`).

## 3. Personalize it
Edit `client/src/data/profile.js`:
- Name, role, introduction and education
- Skills
- Email, LinkedIn and GitHub links
- Resume URL (put your PDF in `client/public/resume.pdf` and use `/resume.pdf`)

Edit projects in `server/seed.js`, then run `npm run seed` again to replace the sample project records.

## API routes
- `GET /api/health` — server status
- `GET /api/projects` — list projects from MongoDB
- `POST /api/contact` — validate and save a contact message

## Deployment overview
- Frontend: deploy `client` to Vercel or Netlify.
- Backend: deploy `server` to Render or another Node host.
- Database: use MongoDB Atlas.
- Set `VITE_API_URL` in the frontend deployment to your deployed API base URL, e.g. `https://your-api.example.com`.
- Set `MONGODB_URI`, `CLIENT_ORIGIN` and `PORT` in the backend host environment variables.
- Redeploy after setting environment variables.

Do not commit `.env` or put database credentials in frontend code.
