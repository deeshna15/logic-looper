import { useAppInit } from '@/hooks/useAppInit';
import { usePersistAchievements } from '@/hooks/usePersistAchievements';

interface Props {
  children: React.ReactNode;
}

export function AppInit({ children }: Props) {
  useAppInit();
  usePersistAchievements();
  return <>{children}</>;
}
