# API documentation

This reference describes the existing Express API for the Anga local-jobs application. It is not a CampusOps AI API specification.

## Base URL and behavior

- Local base URL: `http://localhost:5000/api`.
- `GET /health` returns `{ "ok": true }` after the server starts.
- JSON request bodies are limited to 1 MB.
- Protected routes use `Authorization: Bearer <token>`.
- MongoDB must be available before the API starts listening.
- Route errors return JSON with a `message`; unknown routes return HTTP 404.

## Authentication — `/auth`

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/register` | Create an email/password account with a role. |
| POST | `/login` | Authenticate with email and password. |
| POST | `/send-otp` | Start the phone/OTP flow. |
| POST | `/verify-otp` | Verify an OTP and sign in or continue role setup. |
| GET | `/me` | Return the authenticated user. |
| POST | `/logout` | Acknowledge client-side logout. |

## Profiles — `/profile`

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/` | Get the authenticated user's profile. |
| PUT | `/worker` | Create or update worker profile fields. |
| PUT | `/customer` | Create or update customer profile fields. |

## Jobs — `/jobs`

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/` | Create a job. |
| GET | `/` | List jobs for the current user/role. |
| GET | `/nearby` | Find nearby jobs using the supplied location filters. |
| GET | `/:id` | Get a job. |
| PUT | `/:id` | Update an editable job. |
| DELETE | `/:id` | Delete an owned job. |
| POST | `/:id/apply` | Apply to an open job. |
| GET | `/:id/applicants` | List applicants for an owned job. |
| POST | `/:id/assign` | Assign an applicant to a job. |
| POST | `/:id/complete` | Mark an assigned job complete. |

## Applications — `/applications`

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/my` | List applications for the current user. |
| GET | `/worker` | List applications for a worker. |
| GET | `/customer` | List applications for a customer's jobs. |
| PATCH | `/:id/status` | Update an application status. |

## Notifications — `/notifications`

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/` | List the current user's notifications. |
| PATCH | `/:id/read` | Mark one notification as read. |
| PATCH | `/read-all` | Mark all notifications as read. |

## Workers — `/workers`

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/` | Discover worker profiles. |
| GET | `/:id` | Get a worker profile. |

The exact query and body fields are defined in the corresponding modules under `backend/server/routes/` and the Mongoose models under `backend/server/models/`.
