import { useMemo } from 'react';
import { motion } from 'framer-motion';
import dayjs from 'dayjs';
import { useAppSelector } from '@/store/hooks';
import { getLast365Days } from '@/services/dailyService';

export function Heatmap() {
  const { heatmapData } = useAppSelector((s) => s.streak);

  const { grid, monthLabels } = useMemo(() => {
    const days = getLast365Days();
    const cols = 53;
    const rows = 7;
    const grid: { date: string; solved: boolean; score: number }[][] = [];
    for (let r = 0; r < rows; r++) {
      const row: { date: string; solved: boolean; score: number }[] = [];
      for (let c = 0; c < cols; c++) {
        const i = c * 7 + r;
        const date = i < days.length ? days[i] : '';
        const entry = date ? heatmapData[date] : null;
        row.push({
          date,
          solved: entry?.solved ?? false,
          score: entry?.score ?? 0,
        });
      }
      grid.push(row);
    }

    const months: { col: number; label: string }[] = [];
    let lastMonth = '';
    for (let c = 0; c < cols; c++) {
      const date = days[c * 7];
      if (date) {
        const m = dayjs(date).format('MMM');
        if (m !== lastMonth) {
          months.push({ col: c, label: m });
          lastMonth = m;
        }
      }
    }
    return { grid, monthLabels: months };
  }, [heatmapData]);

  return (
    <div className="overflow-x-auto">
      <div className="inline-block min-w-full">
        <div className="flex gap-1 mb-2 text-xs text-slate-400">
          {monthLabels.map((m) => (
            <span
              key={m.col}
              style={{ marginLeft: m.col === 0 ? 0 : m.col * 12 }}
              className="whitespace-nowrap"
            >
              {m.label}
            </span>
          ))}
        </div>
        <div className="flex gap-[2px]">
          {Array.from({ length: 53 }).map((_, c) => (
            <div key={c} className="flex flex-col gap-[2px]">
              {grid.map((row, r) => {
                const cell = row[c];
                if (!cell?.date)
                  return <div key={`${c}-${r}`} className="w-2 h-2 sm:w-3 sm:h-3" />;
                return (
                  <motion.div
                    key={cell.date}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: (c * 7 + r) * 0.001 }}
                    className={`w-2 h-2 sm:w-3 sm:h-3 rounded-sm ${
                      cell.solved
                        ? cell.score >= 100
                          ? 'bg-primary-500'
                          : cell.score >= 50
                            ? 'bg-primary-600/80'
                            : 'bg-primary-700/60'
                        : 'bg-slate-700/40'
                    }`}
                    title={`${cell.date}: ${cell.solved ? `Solved (${cell.score} pts)` : 'Not played'}`}
                  />
                );
              })}
            </div>
          ))}
        </div>
        <div className="flex gap-4 mt-3 text-xs text-slate-500">
          <span>Less</span>
          <span className="w-3 h-3 rounded-sm bg-slate-700/40" />
          <span className="w-3 h-3 rounded-sm bg-primary-700/60" />
          <span className="w-3 h-3 rounded-sm bg-primary-600/80" />
          <span className="w-3 h-3 rounded-sm bg-primary-500" />
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
