# Frontend

This directory contains the existing React/TanStack web application, static assets, and Capacitor Android project. Dependencies and scripts are managed by the single `package.json` at the repository root to preserve the supplied monolithic app setup.

From the repository root, install dependencies with `npm install`, then run `npm run dev:web`. The frontend reads the root `.env`; `VITE_API_URL` can override the development API URL, which defaults to `http://localhost:5000/api`.

The CampusOps AI landing page is a concept adaptation. The rest of the current application routes still implement Anga worker/customer workflows.
