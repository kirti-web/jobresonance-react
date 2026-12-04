import { Spinner } from '@/components/ui/Spinner';

export function PageLoader() {
  return (
    <div className="grid min-h-dvh place-items-center">
      <Spinner className="size-8" />
    </div>
  );
}
