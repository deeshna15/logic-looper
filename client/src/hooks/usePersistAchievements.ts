import { useEffect, useRef } from 'react';
import { useAppSelector } from '@/store/hooks';
import { saveAchievements } from '@/engine/storage';

export function usePersistAchievements() {
  const { list } = useAppSelector((s) => s.achievements);
  const prevRef = useRef<string>('');

  useEffect(() => {
    const json = JSON.stringify(list.map((a) => ({ id: a.id, unlockedAt: a.unlockedAt })));
    if (json !== prevRef.current) {
      prevRef.current = json;
      saveAchievements(list.map((a) => ({ id: a.id, unlockedAt: a.unlockedAt })));
    }
  }, [list]);
}
