import { Button } from '@mantine/core';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { postUser, type User } from 'api/users';
import { useState } from 'react';
import type { PartialDeep } from 'type-fest';
import UserModal from '../UserModal/UserModal';

export const AddUserForm = () => {
  const navigate = useNavigate();
  const [mutationError, setMutationError] = useState<Error>();

  // Query logic
  const queryClient = useQueryClient();
  const postUserMutation = useMutation({
    mutationFn: postUser,
    onMutate: async (newUser, context) => {
      await context.client.cancelQueries({ queryKey: ['users'] });
      const previousUsers = context.client.getQueryData(['users']);

      // Optimistically update to the new value
      context.client.setQueryData<User[]>(['users'], (previous) => [
        ...(previous || []),
        { ...newUser, id: 999 } as User, // Give a temp ID until re-fetch
      ]);
      // Return a result with the snapshotted value
      return { previousUsers };
    },
    onError: (err, _updatedUser, onMutateResult, context) => {
      context.client.setQueryData(['users'], onMutateResult?.previousUsers);
      setMutationError(err);
    },
    onSuccess: async () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      navigate({ to: '/access/users' });
    },
  });
  const addUser = (values: PartialDeep<User>) => {
    postUserMutation.mutate(values);
  };
  return (
    <UserModal
      title="Add User"
      action={<Button>Add User</Button>}
      onSubmit={addUser}
      error={mutationError?.message}
      onDismissError={() => setMutationError(undefined)}
      actionDisabled={postUserMutation.isPending}
    />
  );
};
