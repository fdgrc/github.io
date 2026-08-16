# fdgrc Audio — MVP scaffold

This is a minimal Next.js + TypeScript + Tailwind scaffold for a short-audio generation app.

Quick start:
1. npm install
2. npm run dev
3. Open http://localhost:3000

What’s included:
- /app/generate — simple prompt form that posts to /api/generate
- /app/gallery — placeholder gallery
- /app/clip/[id] — clip detail (placeholder)
- /app/api/generate — server route that synthesizes a short demo WAV (no external API required)
- components/AudioPlayer.tsx — simple player + download

Replace the demo generation with a real provider by editing app/api/generate/route.ts and using env vars (.env.local).
Add persistence (Supabase/Postgres + Storage) for saving clips & user accounts when ready.

Contact: you@example.com
