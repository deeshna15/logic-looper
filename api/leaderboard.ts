import type { VercelRequest, VercelResponse } from '@vercel/node';

// Vercel serverless function - proxies to main API or implements directly
// For full implementation, use Prisma in serverless context
export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method === 'OPTIONS') return res.status(200).end();

  if (req.method === 'GET') {
    try {
      // In production, query Prisma here with DATABASE_URL
      res.json({ entries: [] });
    } catch {
      res.status(500).json({ entries: [] });
    }
    return;
  }

  if (req.method === 'POST') {
    try {
      const { userId, date, puzzleId, score, timeTaken } = req.body;
      if (!userId || !date || !puzzleId || score == null) {
        return res.status(400).json({ error: 'Missing required fields' });
      }
      // Upsert to DB via Prisma
      res.json({ success: true });
    } catch {
      res.status(500).json({ error: 'Failed to save score' });
    }
    return;
  }

  res.status(405).json({ error: 'Method not allowed' });
}
