import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/access/teams')({
  component: RouteComponent,
  staticData: {
    requiredPermissions: [
      {
        resourceType: 'team',
        operation: 'view',
      },
    ],
  },
});

function RouteComponent() {
  return <h3>Teams Placeholder</h3>;
}
