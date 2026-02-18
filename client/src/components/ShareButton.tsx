import { useState } from 'react';
import { createChallengeUrl } from '@/utils/shareUtils';

interface Props {
  puzzleDate: string;
  puzzleType: string;
  score: number;
  timeTaken: number;
}

export function ShareButton({ puzzleDate, puzzleType, score, timeTaken }: Props) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = createChallengeUrl(puzzleDate, puzzleType, Math.round(score), timeTaken);
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Logic Looper Challenge',
          text: `I scored ${Math.round(score)} on today's puzzle! Can you beat it?`,
          url,
        });
      } else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // Fallback: copy to clipboard
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      onClick={handleShare}
      className="px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-white text-sm font-medium transition-colors"
    >
      {copied ? '✓ Copied!' : 'Share challenge'}
    </button>
  );
}
