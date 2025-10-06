import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/analytics/logs')({
  component: RouteComponent,
});

function RouteComponent() {
  return <h3>Logs Placeholder</h3>;
}
