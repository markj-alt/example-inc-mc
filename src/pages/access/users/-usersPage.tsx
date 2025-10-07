import { Button, Notification } from '@mantine/core';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { PiPlus, PiWarning } from 'react-icons/pi';
import { getUsers } from 'api/users';
import UsersTable from 'components/access/UsersTable/UsersTable';
import { AppPage } from 'components/core/AppPage/AppPage';

export function UsersPage() {
  const navigate = useNavigate();
  const { data, error } = useQuery({
    queryKey: ['users'],
    queryFn: getUsers,
  });
  return (
    <AppPage>
      <AppPage.Title>Users</AppPage.Title>
      <AppPage.Actions>
        <Button
          onClick={() => navigate({ to: '/access/users/add' })}
          leftSection={<PiPlus />}>
          Add User
        </Button>
      </AppPage.Actions>
      <AppPage.Content>
        {error ? (
          <Notification
            color="red"
            title="Error"
            withBorder
            withCloseButton={false}
            icon={<PiWarning />}>
            {error.message}
          </Notification>
        ) : (
          <UsersTable users={data} />
        )}
      </AppPage.Content>
    </AppPage>
  );
}
