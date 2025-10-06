import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/access/roles')({
  component: RouteComponent,
  staticData: {
    requiredPermissions: [
      {
        resourceType: 'role',
        operation: 'view',
      },
    ],
  },
});

function RouteComponent() {
  return <h3>Roles Placeholder</h3>;
}
