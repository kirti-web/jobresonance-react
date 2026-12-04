import { Moon, Sun } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { cn } from '@/lib/cn';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectTheme, themeChanged } from '@/store/sessionSlice';
import type { Theme } from '@/types/session';

const options: { value: Theme; label: string; icon: typeof Sun }[] = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
];

export function AppearanceSettings() {
  const theme = useAppSelector(selectTheme);
  const dispatch = useAppDispatch();

  return (
    <Card>
      <CardHeader
        title="Appearance"
        description="Applied instantly and remembered on this device."
      />
      <CardContent>
        <fieldset className="grid grid-cols-2 gap-3 sm:max-w-sm">
          <legend className="sr-only">Theme</legend>
          {options.map(({ value, label, icon: Icon }) => (
            <label
              key={value}
              className={cn(
                'flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium transition-colors has-focus-visible:ring-2 has-focus-visible:ring-primary/40',
                theme === value
                  ? 'border-primary bg-primary-soft text-primary'
                  : 'border-border text-muted hover:text-fg',
              )}
            >
              <input
                type="radio"
                name="theme"
                value={value}
                checked={theme === value}
                onChange={() => dispatch(themeChanged(value))}
                className="sr-only"
              />
              <Icon aria-hidden className="size-4" />
              {label}
            </label>
          ))}
        </fieldset>
      </CardContent>
    </Card>
  );
}
