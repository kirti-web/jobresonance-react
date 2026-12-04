import { SearchX, TriangleAlert } from 'lucide-react';
import { isRouteErrorResponse, Link, useRouteError } from 'react-router';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { buttonStyles } from '@/components/ui/styles';
import { paths } from '@/config/routes';
import { siteConfig } from '@/config/site';
import { NotFoundError } from '@/lib/demo-api';

export function RouteErrorBoundary() {
  const error = useRouteError();
  const notFound =
    error instanceof NotFoundError || (isRouteErrorResponse(error) && error.status === 404);
  const title = notFound ? 'We could not find that' : 'Something went wrong';

  return (
    <Card className="mx-auto max-w-lg">
      <title>{`${title} · ${siteConfig.name}`}</title>
      <EmptyState
        icon={notFound ? SearchX : TriangleAlert}
        title={title}
        description={
          notFound
            ? 'The item may have been removed, or the link is incorrect.'
            : 'An unexpected error occurred while loading this page. Please try again.'
        }
        action={
          <Link to={paths.dashboard} className={buttonStyles('secondary')}>
            Back to dashboard
          </Link>
        }
      />
    </Card>
  );
}
