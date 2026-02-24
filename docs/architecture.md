# Vote4Me MVP Architecture

## App routes
- `/` landing with slogan CTA.
- `/feed/popular` global time-decayed popular feed.
- `/feed/following` feed from followed users.
- `/p/[postId]` post detail with vote actions + SSE updates.
- `/create` create image or text-only A/B post.
- `/u/[username]` profile and follow action.
- `/admin` moderation queue and reports.

## API routes
- Auth: `/api/auth/[...nextauth]`, `/api/auth/register`
- Posts: create/detail/vote/report/comments
- Feeds: popular/following with cursor
- Upload: S3 presigned URL endpoint
- Moderation: pending list + approve/reject + reports
- Realtime: `/api/sse/posts/[postId]`

## Data model
Prisma models for User, Post, Vote, Comment, Follow, Report, Notification and NextAuth tables.
Indexes cover moderation queue, feed sorting, follow graph lookup and vote uniqueness.

## Scalability and security
- Cursor-based pagination for feeds.
- Atomic vote updates using Prisma transaction.
- Input validation via Zod.
- In-memory rate-limit abstraction (Redis-ready swap point).
- S3 direct uploads through presigned URL.
- Moderation workflow: PENDING -> APPROVED/REJECTED + user reports.
