import express from 'express';
import cors from 'cors';
import session from 'express-session';
import passport from 'passport';
import { prisma } from './lib/prisma.js';
import './auth.js';

const app = express();

const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

app.use(
  cors({
    origin: FRONTEND_URL,
    credentials: true,
  })
);
app.use(express.json());

app.use(
  session({
    secret: process.env.SESSION_SECRET || 'logic-looper-dev-secret-change-in-prod',
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: process.env.NODE_ENV === 'production',
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    },
  })
);
app.use(passport.initialize());
app.use(passport.session());

declare global {
  namespace Express {
    interface User {
      id: string;
      email: string | null;
      streakCount: number;
      totalPoints: number;
    }
  }
}

// Auth routes
app.get('/api/auth/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

app.get(
  '/api/auth/google/callback',
  passport.authenticate('google', { session: true, failureRedirect: `${FRONTEND_URL}/auth?error=google` }),
  (_req, res) => {
    res.redirect(`${FRONTEND_URL}/auth/callback`);
  }
);

app.get('/api/auth/me', (req, res) => {
  if (req.isAuthenticated() && req.user) {
    res.json({
      id: req.user.id,
      email: req.user.email,
      isGuest: false,
      streakCount: req.user.streakCount,
      totalPoints: req.user.totalPoints,
    });
  } else {
    res.status(401).json({ error: 'Not authenticated' });
  }
});

app.post('/api/auth/logout', (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    res.json({ success: true });
  });
});

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'logic-looper-api' });
});

// Daily leaderboard - Top 100 for today
app.get('/api/leaderboard', async (req, res) => {
  try {
    const dateParam = req.query.date as string | undefined;
    const date = dateParam || new Date().toISOString().slice(0, 10);

    const scores = await prisma.dailyScore.findMany({
      where: { date: new Date(date) },
      include: { user: { select: { email: true } } },
      orderBy: { score: 'desc' },
      take: 100,
    });

    const entries = scores.map((s, i) => ({
      rank: i + 1,
      email: s.user.email ?? 'Anonymous',
      score: s.score,
      timeTaken: s.timeTaken ?? 0,
    }));

    res.json({ entries });
  } catch {
    res.status(500).json({ entries: [] });
  }
});

// Submit daily score (for syncing from client)
app.post('/api/leaderboard', async (req, res) => {
  try {
    const { userId, date, puzzleId, score, timeTaken } = req.body;
    if (!userId || !date || !puzzleId || score == null) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    await prisma.dailyScore.upsert({
      where: {
        userId_date: { userId, date: new Date(date) },
      },
      create: { userId, date: new Date(date), puzzleId, score, timeTaken: timeTaken ?? 0 },
      update: { score, timeTaken: timeTaken ?? 0, puzzleId },
    });
    res.json({ success: true });
  } catch {
    res.status(500).json({ error: 'Failed to save score' });
  }
});

app.get('/api/user/:id/stats', async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.params.id },
      include: { stats: true },
    });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch {
    res.status(500).json({ error: 'Internal server error' });
  }
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Logic Looper API running on http://localhost:${PORT}`);
});
