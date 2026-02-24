# Vote4Me MVP

Can’t decide? Vote4Me.

## Stack
- Next.js App Router + TypeScript + Tailwind
- PostgreSQL + Prisma
- NextAuth credentials auth
- S3-compatible uploads (MinIO locally)
- SSE for live vote updates

## Setup
1. `cp .env.example .env`
2. `docker-compose up -d`
3. `pnpm install`
4. `pnpm prisma generate`
5. `pnpm prisma migrate dev --name init`
6. `pnpm dev`

## Features
- Auth (signup/login/logout)
- Create A/B posts (images or text-only)
- Popular + Following feeds
- Vote with 5-minute change window
- Comments + reports
- Moderation queue + admin actions
- Notifications for moderation events
- i18n-ready messages in `messages/en.json`

## Admin
Promote an account:
`pnpm tsx scripts/promote-admin.ts <email>`

## Testing
`pnpm test`
