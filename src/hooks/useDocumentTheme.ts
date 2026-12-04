import { useLayoutEffect } from 'react';
import { useAppSelector } from '@/store/hooks';
import { selectTheme } from '@/store/sessionSlice';
import type { Theme } from '@/types/session';

export function useDocumentTheme(): Theme {
  const theme = useAppSelector(selectTheme);

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return theme;
}
