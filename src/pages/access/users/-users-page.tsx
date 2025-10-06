import { Flex, Notification } from '@mantine/core';
import { useQuery } from '@tanstack/react-query';
import { useParams } from '@tanstack/react-router';
import { getUsers } from 'api/users';
import UserModal from 'components/access/UserModal/UserModal';
import UsersTable from 'components/access/UsersTable/UsersTable';
import { PiWarning } from 'react-icons/pi';

export function Users() {
  const { userId } = useParams({ strict: false });
  const { data, error } = useQuery({
    queryKey: ['users'],
    queryFn: getUsers,
  });
  return (
    <>
      <Flex direction={'column'} gap={'md'} flex={1}>
        <h3>Users</h3>
        {error ? (
          <Notification
            color="red"
            title="Error"
            withBorder
            withCloseButton={false}
            icon={<PiWarning />}
          >
            {error.message}
          </Notification>
        ) : (
          <UsersTable users={data} />
        )}
      </Flex>
      {userId && <UserModal userId={userId} />}
    </>
  );
}
