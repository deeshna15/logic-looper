# Logic Looper

Daily puzzle game combining logic challenges with streak-based motivation. Client-first architecture with minimal server dependency.

## Features

- **365 Unique Puzzles** – Deterministic daily puzzles (5 rotating types)
- **Streak System** – Current & longest streaks with GitHub-style heatmap
- **Hint System** – 3 hints/day, resets at midnight
- **Timed Mode** – Optional timer for extra challenge
- **Progress Saving** – IndexedDB for offline play
- **Authentication** – Guest mode + Google OAuth (placeholder)
- **Leaderboards** – Top 100 daily scores (server-synced)
- **Friend Challenges** – Share results via URL
- **Achievements** – Client-side badges

## Stack

- **Frontend**: React 18, Redux Toolkit, Tailwind CSS, Framer Motion, Day.js, Crypto-js, IndexedDB
- **Backend**: Node.js, Express, PostgreSQL (Neon.tech), Prisma
- **Deployment**: Vercel (serverless)

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL (or Neon.tech account)

### Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment**

   Copy `server/.env.example` to `server/.env` and add your Neon.tech database URL:

   ```
   DATABASE_URL="postgresql://user:password@host/database?sslmode=require"
   ```

3. **Initialize database**

   ```bash
   npm run db:generate
   npm run db:push
   ```

4. **Run development**

   ```bash
   npm run dev
   ```

   - Client: http://localhost:5173  
   - Server: http://localhost:3001

## Project Structure

```
logic-looper/
├── client/                 # React frontend
│   └── src/
│       ├── components/     # Layout, Heatmap, puzzles, etc.
│       ├── engine/         # Generator, validator, IndexedDB
│       ├── hooks/          # useAppInit, usePuzzleComplete
│       ├── pages/          # Home, Play, Stats, Auth, etc.
│       ├── services/       # daily, streak, persistence
│       └── store/          # Redux slices
├── server/                 # Express API
│   ├── prisma/schema.prisma
│   └── src/
├── api/                    # Vercel serverless (optional)
├── package.json
└── README.md
```

## Scripts

| Command        | Description                    |
|----------------|--------------------------------|
| `npm run dev`  | Run client + server in parallel |
| `npm run dev:client` | Client only (port 5173)      |
| `npm run dev:server` | Server only (port 3001)      |
| `npm run build`| Build client and server        |
| `npm run db:push`  | Push Prisma schema to DB  |
| `npm run db:studio`| Open Prisma Studio        |

## Puzzle Types (Rotating Daily)

- Number Matrix (Sudoku-like)
- Pattern Matching
- Sequence Solvers
- Deduction Grids
- Binary Logic

## License

MIT

## Neon & GitHub

- **Neon Project**: `raspy-forest-48971463` (Neon project name: `puzzle_game`).
- To run locally with Neon, copy `server/.env.example` to `server/.env` and set `DATABASE_URL` to your Neon connection string. Keep secrets out of Git; `.env` is ignored by `.gitignore`.
-
- If you want this repository on GitHub, you can create and push it using the `gh` CLI (requires you to be authenticated). Example commands:

```bash
# create a repo in the org `org-holy-base-42424651` (adjust public/private as needed)
gh repo create org-holy-base-42424651/puzzle_game --public --source=. --remote=origin --push

# OR create under your user account:
gh repo create puzzle_game --public --source=. --remote=origin --push
```

- If you prefer the web UI, create a new repo named `puzzle_game` in your GitHub organization or account, then run:

```bash
git remote add origin git@github.com:ORG_OR_USER/puzzle_game.git
git push -u origin main
```

- Note: I added a `.gitignore` at the repo root to exclude `node_modules`, env files, and editor metadata.
