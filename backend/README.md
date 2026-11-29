# Backend

The `server/` directory contains the supplied Express API. It uses MongoDB/Mongoose, JWT authentication middleware, route modules, models, shared error handling, and development seed data. Dependencies and scripts remain in the repository-root `package.json` so the existing lockfiles and install flow stay intact.

Configure `MONGODB_URI`, `JWT_SECRET`, and `PORT` in the root `.env`, then start the API from the repository root with `npm run dev:api`. For Gemini complaint analysis, put `GEMINI_API_KEY` in the root `.env.local` (ignored by Git); `GEMINI_MODEL` is optional and defaults to `gemini-3.8-flash`. The API loads `.env.local` and `.env`. The API does not have separate controller or service directories; current handlers live in `server/routes/`.

The implemented API is for the Anga local-jobs application. Campus-specific requests, scheduling, roles, and data models have not been implemented.
