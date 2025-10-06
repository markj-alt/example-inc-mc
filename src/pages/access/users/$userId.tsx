import { createFileRoute } from '@tanstack/react-router';
import { Users } from './-users-page';

export const Route = createFileRoute('/access/users/$userId')({
  component: Users,
});
