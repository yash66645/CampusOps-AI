# Project overview

## Purpose

CampusOps AI is the intended product direction: make campus issues visible and help campus communities find services, coordinate work, and follow updates.

## What is in this repository today

The source supplied for this task is a full-stack Anga local work MVP. Its landing page has been adapted to CampusOps AI and includes illustrative campus UI screens. Existing application routes, API calls, database schemas, and seed data still cover workers, customers, local jobs, hiring, and the related assistant flows.

This distinction matters for future development: the repository is organized for CampusOps AI, but the backend does not yet implement campus operations.

## Implemented areas

- Animated responsive product landing page.
- React/TanStack route-based app and shared components.
- Worker and customer profile, job, application, and notification flows.
- Email/password and phone/OTP authentication flows.
- Express JSON API backed by MongoDB/Mongoose.
- JWT authorization middleware and development seed data.
- AI assistant/matching logic for the current job and worker domain.
- Capacitor Android project and mobile Vite configuration.

## Not yet implemented for CampusOps AI

- Campus membership, campuses, teams, and campus-specific authorization.
- Issue/facilities request models, assignment, status history, and escalation.
- Room, event, and campus service workflows.
- A CampusOps API and assistant integration.
- Production SMS/OTP delivery, hosted file storage, and a full automated test suite.

## User roles

The code currently implements `worker` and `customer` roles. Students, staff, operations teams, and campus administrators are proposed CampusOps audiences, not backend roles in the current application.

## Team

Tech Force: Yash, Aaditya, and Pranav.
