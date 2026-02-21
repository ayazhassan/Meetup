# Meetup Scheduler

Production-oriented scheduling platform for individual + group meetings with guest booking (email verification), availability constraints, booking limits, calendar integrations, and conferencing links.

## Architecture Overview

- **Web app**: Next.js 15 App Router + TypeScript + Tailwind + shadcn-style primitives.
- **Persistence**: PostgreSQL with Prisma.
- **Auth**: Auth.js (NextAuth v5 beta) with Google + Microsoft OAuth providers.
- **Async workflows**: Inngest functions for external event + conferencing lifecycle.
- **Email**: Resend-compatible sender abstraction + ICS generation.
- **Scheduling engine**: merges busy intervals, subtracts conflicts, computes group intersections, then discretizes slots at 15-min granularity.

## Core product flows

1. Guest selects slot and submits details.
2. API creates `PENDING_VERIFICATION` appointment + hashed verification token.
3. Guest verifies one-time link from email.
4. Appointment transitions to `CONFIRMED`, confirmation email + ICS are sent.
5. Inngest jobs create/update external calendar events and conferencing links.

## Data Model Highlights

The Prisma schema includes:

- `integrations`: encrypted OAuth tokens for Google/Microsoft/Zoom.
- `calendars`: external calendars with `isPrimaryScheduling` + `isReadBusy` flags.
- `external_events`: mapping of internal appointment to provider event IDs.
- `conferencing`: per-appointment join + host links and external meeting IDs.

Also includes appointments, slot holds, meeting types, availability template + overrides, and member booking limits.

## API Routes

- `POST /api/member/integrations/google/connect`
- `POST /api/member/integrations/microsoft/connect`
- `POST /api/member/integrations/zoom/connect`
- `GET /api/member/integrations/status`
- `GET /api/member/calendars`
- `POST /api/member/calendars/primary`
- `POST /api/member/calendars/read-busy`
- `POST /api/guest/booking`
- `GET /api/guest/verify`

## OAuth Setup

### Google Cloud (Calendar + Meet)
1. Create OAuth app in Google Cloud Console.
2. Add redirect URI: `http://localhost:3000/api/auth/callback/google`.
3. Enable Calendar API and scopes for calendar + conference creation.
4. Set `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`.

### Azure App Registration (Outlook + Teams)
1. Register app in Azure Entra.
2. Add redirect URI: `http://localhost:3000/api/auth/callback/microsoft-entra-id`.
3. Add delegated Graph permissions for Calendars and OnlineMeetings.
4. Set `AUTH_MICROSOFT_ENTRA_ID_ID`, `AUTH_MICROSOFT_ENTRA_ID_SECRET`, `AUTH_MICROSOFT_ENTRA_ID_ISSUER`.

### Zoom Marketplace
1. Create OAuth app in Zoom Marketplace.
2. Set redirect URI based on your auth callback route.
3. Add meeting read/write scopes.
4. Set `ZOOM_CLIENT_ID`, `ZOOM_CLIENT_SECRET`.

## Local Development

```bash
npm install
cp .env.example .env
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run dev
```

## Docker

```bash
docker-compose up --build
```

## Tests

```bash
npm run test
npm run test:e2e
```
