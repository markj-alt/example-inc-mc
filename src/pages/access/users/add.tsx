import { createFileRoute } from '@tanstack/react-router';
import { AddUserForm } from 'components/access/AddUserForm/AddUserForm';
import { UsersPage } from './-usersPage';

export const Route = createFileRoute('/access/users/add')({
  component: AddUser,
});

function AddUser() {
  return (
    <>
      <UsersPage />
      <AddUserForm />
    </>
  );
}
