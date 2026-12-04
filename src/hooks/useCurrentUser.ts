import { useAppSelector } from '@/store/hooks';
import { selectUser } from '@/store/sessionSlice';
import type { User } from '@/types/session';

export function useCurrentUser(): User {
  const user = useAppSelector(selectUser);
  if (!user) throw new Error('useCurrentUser must be used within the authenticated layout.');
  return user;
}
