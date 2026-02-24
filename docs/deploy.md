# Deploy Notes

1. Provision PostgreSQL and an S3-compatible bucket.
2. Set environment variables from `.env.example`.
3. Run `pnpm prisma migrate deploy`.
4. Build and start with `pnpm build && pnpm start`.
5. Put behind reverse proxy (Nginx/Caddy) with HTTPS.
