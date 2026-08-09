# Notebook — AI Study Notes

A full-stack study notes app for organizing what you're learning about AI:
markdown notes with topics/tags, AI-powered summaries and Q&A over your own
notes (via Claude), and spaced-repetition flashcards (SM-2, the same
algorithm Anki uses).

**Stack:** Next.js 16 (App Router, API routes) · Prisma ORM · SQLite (dev) /
Postgres (prod) · Tailwind CSS · Google Gemini API (free tier).

## Features

- **Notes** — markdown editor with live preview, organized into topics
  (folders) and tags, full-text search.
- **AI summarize** — turns a note into a 3-5 bullet summary.
- **AI flashcard generation** — turns a note into a set of Q&A flashcards.
- **Ask your notes** — a chat panel that answers questions using your notes
  as context (scoped to the open note, or searched across everything).
- **Spaced repetition review** — SM-2 scheduling; a "Review" tab shows only
  cards due today and reschedules them based on how well you recalled them.

## 1. Run it locally

```bash
npm install
npx prisma generate
npm run db:push        # creates dev.db (SQLite) from the schema
npm run db:seed        # optional: adds one example folder + note
```

Copy `.env.example` to `.env` and add a **free** Gemini API key:

1. Go to https://aistudio.google.com/apikey
2. Sign in with any Google account, click "Create API key" (no credit card)
3. Paste it into `.env`

The app runs fine without it too — you'll just see an error if you click a
Summarize/Flashcard/Ask button.

```bash
cp .env.example .env
# edit .env and set GEMINI_API_KEY

npm run dev
```

**About the free tier:** `gemini-2.5-flash` (the model this app uses) has no
cost on Google's free tier — currently around 10 requests/minute and a few
hundred requests/day, which is far more than a personal study-notes app
needs. Limits are set by Google and can change; see
https://ai.google.dev/gemini-api/docs/rate-limits for the current numbers.

Open http://localhost:3000.

## 2. Deploy to Vercel

Vercel's serverless functions don't have a persistent filesystem, so SQLite
won't work in production — you need a hosted Postgres database. The free
tiers of [Neon](https://neon.tech) or [Supabase](https://supabase.com) both
work well and take about two minutes to set up.

**Steps:**

1. Push this project to a GitHub repo.
2. Create a Postgres database on Neon or Supabase and copy its connection
   string.
3. In `prisma/schema.prisma`, change:
   ```prisma
   datasource db {
     provider = "sqlite"
   ```
   to:
   ```prisma
   datasource db {
     provider = "postgresql"
   ```
4. Import the repo into Vercel (vercel.com/new).
5. In the Vercel project's Environment Variables, add:
   - `DATABASE_URL` — your Postgres connection string
   - `GEMINI_API_KEY` — your free Gemini API key
6. Deploy. The build command (`prisma generate && next build`) is already
   set in `package.json`.
7. After the first deploy, run the schema against your production database
   once from your local machine:
   ```bash
   DATABASE_URL="<your prod url>" npx prisma db push
   ```

That's it — every push to the repo will redeploy automatically.

## Project structure

```
src/app/                # pages + API routes (App Router)
  api/notes/             CRUD for notes (search, tags, folder filter)
  api/folders/            CRUD for topics
  api/flashcards/          list due cards, create, review (SM-2)
  api/ai/                  summarize, qa, flashcards (Gemini calls)
src/components/         # Sidebar, NoteList, NoteEditor, FlashcardReview, AIPanel
src/lib/                # prisma client, SM-2 algorithm, Gemini client
prisma/schema.prisma    # Folder, Note, Tag, NoteTag, Flashcard models
```

## Extending it

Some natural next steps if you want to keep building:

- **Auth** — add [Clerk](https://clerk.com) or [NextAuth](https://authjs.dev)
  and add a `userId` column to `Folder`/`Note`/`Flashcard` so the app supports
  more than one person.
- **Rich attachments** — image upload on notes (Vercel Blob or S3).
- **Export** — a route that zips all notes to markdown files.
- **Graph view** — notes are already tagged; a force-directed graph of
  tag co-occurrence would fit the "notebook" theme well.
