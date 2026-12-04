import { ArrowRight, type LucideIcon } from 'lucide-react';

interface RoleOptionProps {
  icon: LucideIcon;
  title: string;
  description: string;
  onSelect: () => void;
}

export function RoleOption({ icon: Icon, title, description, onSelect }: RoleOptionProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className="group flex w-full cursor-pointer items-center gap-4 rounded-xl border border-border bg-surface p-4 text-left transition-all hover:border-primary hover:shadow-md sm:p-5"
    >
      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
        <Icon aria-hidden className="size-6" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold text-fg">{title}</span>
        <span className="mt-0.5 block text-sm text-muted">{description}</span>
      </span>
      <ArrowRight
        aria-hidden
        className="size-5 shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-primary"
      />
    </button>
  );
}
