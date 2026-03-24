# ResearchHub Web Application

ResearchHub is a full-stack academic collaboration platform scaffolded for a Modern Web Technologies project. The app includes a dashboard, featured papers, research projects, researcher profiles, bookmark tracking, and a paper submission workflow.

## Assumptions

The assignment brief was not present in this workspace, so this implementation uses the project name `ResearchHub` and follows a safe course-aligned interpretation:

- Next.js frontend
- Express.js backend
- Structured REST APIs
- Role-oriented academic collaboration domain
- Validation and business rules at the backend

## Project Structure

- `frontend/` - Next.js user interface
- `backend/` - Express API

## Features

- Research intelligence dashboard with KPIs
- Browse papers, projects, and researchers
- Highlight trending topics and bookmark counts
- Submit a new paper with backend validation
- Filter papers by topic
- Responsive layout for desktop and mobile

## API Endpoints

- `GET /health`
- `GET /api/overview`
- `GET /api/papers`
- `GET /api/papers/:id`
- `POST /api/papers`
- `GET /api/projects`
- `GET /api/researchers`

## Run Locally

Install dependencies in each app, then start both servers:

```bash
cd backend
npm install
npm run dev
```

```bash
cd frontend
npm install
npm run dev
```

Frontend default: `http://localhost:3000`

Backend default: `http://localhost:3001`
