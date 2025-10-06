import {
  ActionIcon,
  Button,
  Group,
  Modal,
  Skeleton,
  Stack,
  Table,
  Text,
  Tooltip,
  useMantineTheme,
} from '@mantine/core';
import { PiX } from 'react-icons/pi';
import { deleteUser, type User } from 'api/users';
import { useHasPermission } from 'hooks/useHasPermission';
import { Link } from '@tanstack/react-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useDisclosure } from '@mantine/hooks';
import { useState } from 'react';

type PropTypes = {
  users?: User[];
};
const UsersTable = ({ users }: PropTypes) => {
  const [
    confirmDeleteOpened,
    { open: openConfirmDelete, close: closeConfirmDelete },
  ] = useDisclosure(false);
  const [userToDelete, setUserToDelete] = useState<User>();
  const canDelete = useHasPermission({
    resourceType: 'user',
    operation: 'delete',
  });

  const queryClient = useQueryClient();
  const deleteUserMutation = useMutation({
    mutationFn: (userId: string) => deleteUser(userId),
    onSettled: () => setUserToDelete(undefined),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
  const onClickDelete = (user: User) => {
    setUserToDelete(user);
    openConfirmDelete();
  };
  const onConfirmDelete = () => {
    if (!userToDelete) return;
    deleteUserMutation.mutate(String(userToDelete.id));
    closeConfirmDelete();
  };

  const theme = useMantineTheme();
  const LoadingRow = () => (
    <Table.Tr>
      <Table.Td>
        <Skeleton
          height={theme.fontSizes.sm}
          p={theme.spacing.xs}
          role="progressbar"
        >
          Typical Name
        </Skeleton>
      </Table.Td>
      <Table.Td>
        <Skeleton
          height={theme.fontSizes.sm}
          p={theme.spacing.xs}
          role="progressbar"
        >
          username
        </Skeleton>
      </Table.Td>
      <Table.Td>
        <Skeleton
          height={theme.fontSizes.sm}
          p={theme.spacing.xs}
          role="progressbar"
        >
          typical.name@email.com
        </Skeleton>
      </Table.Td>
      {canDelete && <Table.Td />}
    </Table.Tr>
  );
  const UserRow = ({ user }: { user: User }) => (
    <Table.Tr
      opacity={
        user.id === userToDelete?.id && deleteUserMutation.isPending
          ? '0.5'
          : '1'
      }
    >
      <Table.Td>
        <Link to="/access/users/$userId" params={{ userId: String(user.id) }}>
          {user.name}
        </Link>
      </Table.Td>
      <Table.Td>{user.username}</Table.Td>
      <Table.Td>{user.email}</Table.Td>
      {canDelete && (
        <Table.Td>
          <Tooltip label="Delete User">
            <ActionIcon
              variant="subtle"
              color="red"
              aria-label="Delete User"
              disabled={deleteUserMutation.isPending}
              onClick={() => onClickDelete(user)}
            >
              <PiX />
            </ActionIcon>
          </Tooltip>
        </Table.Td>
      )}
    </Table.Tr>
  );
  return (
    <>
      <Table>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Name</Table.Th>
            <Table.Th>Username</Table.Th>
            <Table.Th>Email</Table.Th>
            {canDelete && <Table.Th w={48}></Table.Th>}
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {users
            ? users.map((user) => <UserRow key={user.id} user={user} />)
            : new Array(10).fill('').map((_, i) => <LoadingRow key={i} />)}
        </Table.Tbody>
      </Table>

      <Modal
        opened={confirmDeleteOpened}
        onClose={closeConfirmDelete}
        centered
        withCloseButton={false}
      >
        <Stack gap="sm">
          <Text>Are you sure you want to delete {userToDelete?.name}?</Text>
          <Group justify="flex-end">
            <Button color="grey" onClick={closeConfirmDelete}>
              Cancel
            </Button>
            <Button onClick={onConfirmDelete}>Delete User</Button>
          </Group>
        </Stack>
      </Modal>
    </>
  );
};

export default UsersTable;
