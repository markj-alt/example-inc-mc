import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/analytics/monitoring')({
  component: RouteComponent,
});

function RouteComponent() {
  return <h3>Monitoring Placeholder</h3>;
}
