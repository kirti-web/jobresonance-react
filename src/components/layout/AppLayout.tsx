import { useState } from 'react';
import { Navigate, Outlet } from 'react-router';
import { paths } from '@/config/routes';
import { useAppSelector } from '@/store/hooks';
import { selectRole, selectUser } from '@/store/sessionSlice';
import { NavigationProgress } from './NavigationProgress';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

export function AppLayout() {
  const role = useAppSelector(selectRole);
  const user = useAppSelector(selectUser);
  const [menuOpen, setMenuOpen] = useState(false);

  // session cleared (sign out / switch role), go back to login
  if (!role || !user) return <Navigate to={paths.login} replace />;

  return (
    <div className="min-h-dvh">
      <a
        href="#main"
        className="sr-only z-70 rounded-md bg-primary px-3 py-2 text-primary-fg focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <NavigationProgress />
      <Sidebar
        role={role}
        open={menuOpen}
        onClose={() => {
          setMenuOpen(false);
        }}
      />
      <div className="lg:pl-64">
        <Topbar
          role={role}
          user={user}
          onOpenMenu={() => {
            setMenuOpen(true);
          }}
        />
        <main id="main" className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
