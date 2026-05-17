# 🚀 Trackify — AI-Powered Job Tracker

Track job applications intelligently with AI-driven resume analysis.

## 🎯 The Problem
Job seekers lose track of applications across LinkedIn, Naukri, Indeed, etc. Keeping track of deadlines, resume versions, and application statuses in spreadsheets is tedious.

## ✨ The Solution: Trackify
Trackify centralizes everything and uses AI to give personalized resume tips per job. It features a stunning SaaS-style interface, automatic job detail scraping, and intelligent feedback.

### Key Features
- 📌 **Visual Kanban Board**: Drag-and-drop your applications across stages (Applied → Interview → Offer).
- 🤖 **AI Resume Analyzer**: Powered by GPT-3.5. Upload your PDF resume, paste the job description, and get instant, tailored feedback on what to add, improve, or what's missing.
- 🔗 **Auto-fetch Job Details**: Paste a job URL and let the scraper automatically pull the company, role, location, and description.
- 📅 **Deadline Reminders**: Never miss an application deadline with automated email alerts.
- 📊 **Application Analytics**: Visual dashboard showing success rates, response times, and upcoming deadlines.

## 🛠️ Tech Stack
**Frontend:**
- React 18 (Vite)
- Tailwind CSS v3
- Framer Motion (Animations)
- @dnd-kit (Drag and Drop)
- React Hook Form + Zod (Validation)
- TanStack Query (React Query)
- React Router v6

**Backend:**
- Node.js + Express.js
- MongoDB + Mongoose
- OpenAI SDK (GPT-3.5-turbo)
- Cheerio (Web Scraping)
- Node-cron + Nodemailer (Email Reminders)
- JWT Auth + bcrypt

## ⚙️ Setup Instructions

### 1. Backend Setup
1. Open terminal and navigate to the `server` directory: `cd server`
2. Run `npm install`
3. Open `server/.env` and fill in your credentials:
   - `MONGO_URI`: Your MongoDB connection string
   - `OPENAI_API_KEY`: Your OpenAI API key
   - `JWT_SECRET` / `JWT_REFRESH_SECRET`: Secure random strings
   - `EMAIL_USER` / `EMAIL_PASS`: For sending reminder emails
4. Run `npm run dev` to start the backend on port 5000.

### 2. Frontend Setup
1. Open a new terminal and navigate to the `client` directory: `cd client`
2. Run `npm install`
3. Run `npm run dev` to start the frontend on port 5173.
4. Open your browser to `http://localhost:5173`.

## 📸 Screenshots
*(Add screenshots of your dashboard, Kanban board, and AI analysis here)*

---
*Built for job seekers who want an edge.*
