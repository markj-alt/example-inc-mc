import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/analytics/alerts')({
  component: RouteComponent,
});

function RouteComponent() {
  return <h3>Alerts Placeholder</h3>;
}
