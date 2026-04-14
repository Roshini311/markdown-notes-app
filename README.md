# Markdown Notes Application

A full-stack notes application built with React, Node.js, Express, and SQLite. Features include a live markdown editor, split-screen preview, dark mode, tags, and search functionality.

## Features Included
- **Core Needs**: Create, read, update, delete notes.
- **Markdown Live Preview**: Real-time markdown rendering using `react-markdown`.
- **Database Persistence**: SQLite database holds notes data, with `tags` and multiple timestamps.
- **Bonus: Debounced Auto-Save**: Save calls to the API trigger effectively when typing pauses.
- **Bonus: Tags System**: Manage notes via commas and tags displayed stylishly.
- **Bonus: Dark Mode**: Switch between sleek Dark and Light themes.
- **Bonus: Responsive Grid**: Flex layouts wrap naturally into stack columns for mobile browsers.

## Tech Stack
- Frontend: React (Vite), CSS
- Backend: Node.js, Express, SQLite

## Setup Instructions

### Backend
1. Open a terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Express server:
   ```bash
   node server.js
   ```
   *Note: On your first run, `notes.db` will be initialized automatically with the correct schema (`tags`, `created_at`, `updated_at`).*

### Frontend
1. Open a separate terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install frontend dependencies:
   ```bash
   npm install
   ```
3. Run the Vite development server:
   ```bash
   npm run dev
   ```

## Production Deployment Tips
- **Vercel / Netlify**: The `frontend` folder can be easily deployed by pointing the build command to `npm run build` and output directory to `dist`. Ensure to adjust `API_URL` to your production backend.
- **Render / Railway**: The `backend` can be deployed identically as a background worker/web service by setting the start command to `node server.js`. Switch from SQLite to PostgreSQL if persistence across deployments is needed on stateless containers.
