# CampusOps AI

**Make Every Campus Issue Visible.**

CampusOps AI is the project home for a campus operations product concept and its current web application. The landing page presents CampusOps AI. The existing application and API beneath it are still the Anga local work MVP, with worker/customer accounts, local jobs, and hiring flows. This repository organization preserves that working code; it does not claim those flows have already been converted into campus operations features.

## Project overview

Campus communities need a clear way to report issues, find services, coordinate facilities and events, and follow updates. CampusOps AI is intended to bring those tasks together in one place so students, staff, and campus teams can see what needs attention and what happens next.

### Current implementation

- Responsive CampusOps AI landing page with the existing GSAP, ScrollTrigger, and Lenis animations.
- React application with file-based routes for authentication, worker and customer experiences, and an assistant.
- Worker and customer authentication, profiles, job posting, applications, saved items, notifications, and job status flows.
- Express API backed by MongoDB/Mongoose, with JWT middleware, OTP flows, request validation, and development seed data.
- AI assistant and matching logic for the current jobs and workers domain.
- Capacitor Android project and mobile build configuration.

### CampusOps AI work still to be built

The existing API models and application workflows are for local hiring. Campus-specific issue reporting, campus/team roles, facilities work orders, room and event operations, campus tenancy, and their API endpoints are not implemented yet. The homepage phone illustrations are concept mockups, not screenshots of a functioning CampusOps application.

See [the project overview](docs/project-overview.md) and [architecture notes](docs/architecture.md) for more detail.

## User roles

| Area | Current code | CampusOps AI direction |
| --- | --- | --- |
| Authentication and app flows | Worker and Customer roles | Student, Staff, Operations Team, and Administrator roles remain future work |
| AI assistant | Job and worker discovery/help | Campus service and operations guidance remains future work |
| Backend data | Users, OTPs, worker/customer profiles, jobs, applications, notifications | Campus, facilities request, room, and event models remain future work |

## Technology stack

- **Frontend:** React 19, TanStack Start/Router/Query, TypeScript, Vite 8, Tailwind CSS 4, GSAP, ScrollTrigger, Lenis, Lucide, Sonner.
- **Backend:** Node.js, Express 5, MongoDB, Mongoose, JWT, and Node `crypto` password hashing.
- **Mobile:** Capacitor 8 and the Android Gradle project.
- **Package management:** one root `package.json` for the existing full-stack app; `package-lock.json` and `bun.lock` are preserved.

## Repository structure

```text
CampusOps-AI/
├── frontend/
│   ├── android/             # Capacitor Android project
│   ├── mobile/              # Mobile Vite entry
│   ├── public/              # Static and demo assets
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── lib/             # API client, session, data, assistant logic
│   │   └── routes/          # TanStack file routes
│   ├── capacitor.config.ts
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── vite.mobile.config.ts
├── backend/
│   └── server/
│       ├── config/          # MongoDB connection
│       ├── middleware/      # JWT authorization
│       ├── models/          # Mongoose models
│       ├── routes/          # Express API routes
│       ├── utils/
│       ├── seed.js
│       └── server.js
├── docs/
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── bun.lock
```

There are no separate controller or service layers in the supplied backend. Route handlers contain the current request logic; no placeholder layers were added.

## Requirements

- Node.js 22.12 or later (Node 22 LTS or newer is recommended).
- npm (included with Node.js) or Bun.
- MongoDB for the API and database-backed application flows.
- Android Studio/JDK/Android SDK only when building the Android app.

## Installation and environment

Run these commands from the repository root:

```powershell
npm install
Copy-Item .env.example .env
```

Open `.env` and set `MONGODB_URI` and a long, private `JWT_SECRET`. The `.env.example` file contains placeholders only. Do not commit `.env` or put real credentials in frontend variables. The Google Maps key is optional and is exposed to the browser when used as a `VITE_` variable, so restrict that key in Google Cloud.

The frontend and API read the root `.env` file. The API requires MongoDB to start; without a configured, reachable `MONGODB_URI`, `npm run dev:api` exits with a configuration or connection error.

## Frontend setup

From the repository root:

```powershell
npm run dev:web
```

The configured Vite server is normally available at `http://localhost:8080/`. The web app can be run on its own, but API-backed features need the backend. In development, the API client uses `http://localhost:5000/api` unless `VITE_API_URL` is set.

Useful frontend commands:

```powershell
npm run build
npm run preview
npm run build:mobile
```

## Backend setup

Set `MONGODB_URI` and `JWT_SECRET` in the root `.env`, then run:

```powershell
npm run dev:api
```

The API listens on port `5000` by default and provides `GET /api/health`. In development, the server seeds demo data when the database is empty. OTP/demo behavior is development-only; configure a production OTP provider and secrets before deployment. The current authentication code has a development fallback for `JWT_SECRET`, so always set a strong secret for any deployed environment.

## Run the complete project locally

Once MongoDB is available and `.env` is configured:

```powershell
npm run dev
```

This starts the API and web server together. Run `npm run dev:web` by itself for the landing page, or `npm run dev:api` by itself for the API. Android assets can be built and synchronized with `npm run android:sync` on a machine with the Android toolchain installed.

## API overview

The Express API currently exposes authentication, profile, jobs, applications, notifications, and worker endpoints. See the [API reference](docs/api-documentation.md) for paths and route groups. The API documentation describes the existing local-jobs backend; it is not a CampusOps API specification.

## Verification

Available checks:

```powershell
npm run build
npm run lint
```

The backend has no test or lint script in the supplied package. Its JavaScript files can be syntax-checked with Node. Database-backed startup requires MongoDB. Do not treat a successful frontend build as verification of the backend runtime or database connection.

## Future improvements

- Define CampusOps-specific roles, campuses, permissions, and tenant boundaries.
- Implement facilities requests, ownership, status updates, and audit history.
- Add room scheduling and event operations workflows.
- Connect campus-specific assistant content and actions to real APIs.
- Add production OTP delivery, password recovery, file storage, and notification providers.
- Add automated frontend, API, and database integration tests.

## Team

**Tech Force**

- Yash
- Aaditya
- Pranav

## License

No license was present in the supplied project, and no license type has been selected. Choose a license before presenting this repository as open source.
