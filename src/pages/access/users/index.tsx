import { createFileRoute } from '@tanstack/react-router';
import { UsersPage } from './-usersPage';

export const Route = createFileRoute('/access/users/')({
  component: UsersPage,
  staticData: {
    requiredPermissions: [
      {
        resourceType: 'user',
        operation: 'view',
      },
    ],
  },
});
