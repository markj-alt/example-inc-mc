import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/analytics/dashboards')({
  component: AnalyticsDashboards,
});

function AnalyticsDashboards() {
  return <h3>Dashboards Placeholder</h3>;
}
