import { createFileRoute } from '@tanstack/react-router';
import { UserForm } from 'components/access/UserForm/UserForm';
import { UsersPage } from './-usersPage';

export const Route = createFileRoute('/access/users/$userId')({
  component: EditUser,
});

function EditUser() {
  const { userId } = Route.useParams();
  return (
    <>
      <UsersPage />
      <UserForm userId={userId} />
    </>
  );
}
