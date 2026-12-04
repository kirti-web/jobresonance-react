import { Sparkles, X } from 'lucide-react';
import { NavLink } from 'react-router';
import { Button } from '@/components/ui/Button';
import { navigation } from '@/config/navigation';
import { cn } from '@/lib/cn';
import type { Role } from '@/types/session';
import { BrandLogo } from './BrandLogo';

interface SidebarProps {
  role: Role;
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ role, open, onClose }: SidebarProps) {
  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Close navigation"
          tabIndex={-1}
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/45 lg:hidden"
        />
      )}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-border bg-surface transition-transform duration-300 lg:visible lg:translate-x-0',
          open ? 'translate-x-0' : 'invisible -translate-x-full',
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-border px-5">
          <BrandLogo />
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label="Close navigation"
            onClick={onClose}
          >
            <X className="size-5" />
          </Button>
        </div>

        <nav aria-label="Main" className="flex-1 space-y-1 overflow-y-auto p-3">
          <p className="px-3 pb-2 text-[10px] font-semibold tracking-wider text-muted uppercase">
            Menu
          </p>
          {navigation[role].map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary-soft text-primary shadow-sm'
                    : 'text-muted hover:bg-surface-2 hover:text-fg',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <Icon aria-hidden className="size-5" />
                  {label}
                  {isActive && <span className="ml-auto size-1.5 rounded-full bg-primary" />}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-border p-4">
          <div className="rounded-xl bg-primary-soft p-4">
            <Sparkles aria-hidden className="size-5 text-primary" />
            <p className="mt-2 text-sm font-semibold text-fg">Demo workspace</p>
            <p className="mt-0.5 text-xs text-muted">All data is static and resets on reload.</p>
          </div>
        </div>
      </aside>
    </>
  );
}
