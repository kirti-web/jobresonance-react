import { LogOut, Menu } from 'lucide-react';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { roleLabels } from '@/config/navigation';
import { useAppDispatch } from '@/store/hooks';
import { signedOut } from '@/store/sessionSlice';
import type { Role, User } from '@/types/session';
import { ThemeToggle } from './ThemeToggle';

interface TopbarProps {
  role: Role;
  user: User;
  onOpenMenu: () => void;
}

export function Topbar({ role, user, onOpenMenu }: TopbarProps) {
  const dispatch = useAppDispatch();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-surface/85 px-4 backdrop-blur sm:px-6 lg:px-8">
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden"
        aria-label="Open navigation"
        onClick={onOpenMenu}
      >
        <Menu className="size-5" />
      </Button>
      <Badge tone="accent" className="hidden sm:inline-flex">
        Demo data
      </Badge>

      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        <Badge tone="primary">{roleLabels[role]}</Badge>
        <ThemeToggle />
        <div className="hidden items-center gap-3 border-l border-border pl-3 md:flex">
          <Avatar name={user.name} size="sm" />
          <div className="leading-tight">
            <p className="text-sm font-semibold text-fg">{user.name}</p>
            <p className="text-xs text-muted">{user.title}</p>
          </div>
        </div>
        <Button
          variant="secondary"
          size="sm"
          aria-label="Switch role"
          title="Sign out and choose another role"
          onClick={() => dispatch(signedOut())}
        >
          <LogOut aria-hidden className="size-4" />
          <span className="hidden sm:inline">Switch role</span>
        </Button>
      </div>
    </header>
  );
}
