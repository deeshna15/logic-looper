import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { parseChallengeUrl } from '@/utils/shareUtils';
import { motion } from 'framer-motion';

export function ChallengePage() {
  const { state } = useParams<{ state: string }>();
  const [parsed, setParsed] = useState<ReturnType<typeof parseChallengeUrl>>(null);

  useEffect(() => {
    if (state) setParsed(parseChallengeUrl(state));
  }, [state]);

  if (!parsed) {
    return (
      <div className="max-w-md mx-auto text-center">
        <h1 className="text-xl font-bold text-white mb-4">Invalid challenge link</h1>
        <Link to="/" className="text-primary-400 hover:underline">Go home</Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-md mx-auto text-center"
    >
      <h1 className="text-2xl font-bold text-white mb-4">Challenge from a friend</h1>
      <div className="rounded-xl border border-slate-700/50 bg-slate-800/30 p-6 space-y-4">
        <p className="text-slate-300">
          Puzzle: <span className="text-primary-400">{parsed.type.replace(/_/g, ' ')}</span>
        </p>
        <p className="text-slate-300">
          Date: <span className="text-white">{parsed.date}</span>
        </p>
        <p className="text-slate-300">
          Their score: <span className="text-primary-400 font-bold">{parsed.score}</span> pts
        </p>
        <p className="text-slate-300">
          Time: <span className="text-white">{parsed.timeTaken}s</span>
        </p>
        <p className="text-slate-500 text-sm pt-2">Can you beat it?</p>
        <Link
          to="/play"
          className="inline-block px-6 py-3 rounded-xl bg-primary-500 hover:bg-primary-600 text-white font-semibold"
        >
          Play today&apos;s puzzle
        </Link>
      </div>
    </motion.div>
  );
}
