import { useEffect, useState } from 'react';
import { getDaysUntilMidnight } from '@/services/dailyService';

export function CountdownToMidnight() {
  const [seconds, setSeconds] = useState(getDaysUntilMidnight());

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds(getDaysUntilMidnight());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;

  return (
    <span className="font-mono text-slate-400 text-sm">
      Next puzzle in {h}h {m}m {s}s
    </span>
  );
}
