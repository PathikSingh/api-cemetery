# API Cemetery

API Cemetery is a cinematic memorial archive for discontinued APIs and an early-warning surface for APIs already drifting toward deprecation. It combines a 3D orbital graveyard, searchable memorial records, and a "life support" monitoring layer into one developer-facing experience.

## Why this project exists

When major APIs shut down, developers usually piece the story together from scattered changelogs, old announcements, and social posts. API Cemetery is designed to become a durable reference for:

- what died
- why it died
- how much damage it caused
- which APIs are already showing warning signs

## Current experience

- Orbital "Active Graveyard" hero built with React Three Fiber
- Search and filter across memorial entries
- Individual memorial pages for dead APIs
- Life Support Ward for APIs at risk
- Atmospheric motion, hover intelligence, and ambient audio
- Prisma schema and seed pipeline for future data-backed expansion

## Tech stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Three.js with React Three Fiber and Drei
- Framer Motion
- Prisma

## Local development

1. Install dependencies

```bash
npm install
```

2. Start the development server

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## Data

The current homepage reads from local seed data:

- `data/seed/dead-apis.json`
- `data/seed/life-support.json`
- `data/seed/companies.json`

Prisma schema and seed scripts are already included so the project can grow into a database-backed product.

## Scripts

```bash
npm run dev
npm run lint
npm run build
npm run seed
```

## Validation

The project is verified with:

```bash
npm run lint
npm run build
```

## Roadmap direction

- Expand the archive with more dead APIs and richer records
- Add real submissions, moderation, and editorial workflows
- Add alerts and monitoring for at-risk APIs
- Improve SEO, social sharing, and memorial discoverability
- Move the live frontend from seed JSON to a production data backend
