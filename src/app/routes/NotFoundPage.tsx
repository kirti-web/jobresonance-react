import { Compass } from 'lucide-react';
import { Link } from 'react-router';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { buttonStyles } from '@/components/ui/styles';
import { paths } from '@/config/routes';
import { siteConfig } from '@/config/site';

export function NotFoundPage() {
  return (
    <main className="grid min-h-dvh place-items-center p-4">
      <title>{`Page not found · ${siteConfig.name}`}</title>
      <Card className="w-full max-w-md">
        <EmptyState
          icon={Compass}
          title="Page not found"
          description="The page you are looking for does not exist or has moved."
          action={
            <Link to={paths.dashboard} className={buttonStyles()}>
              Go to dashboard
            </Link>
          }
        />
      </Card>
    </main>
  );
}
