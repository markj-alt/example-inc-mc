import { Button } from '@mantine/core';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { getUser, patchUser, type User } from 'api/users';
import { useHasPermission } from 'hooks/useHasPermission';
import { useState } from 'react';
import type { PartialDeep } from 'type-fest';
import UserModal from '../UserModal/UserModal';

export const UserForm = ({ userId }: { userId: string }) => {
  const navigate = useNavigate();
  const canEdit = useHasPermission({ resourceType: 'user', operation: 'edit' });
  const [mutationError, setMutationError] = useState<Error>();

  // Query logic
  const queryClient = useQueryClient();
  const queryKey = ['user', userId];
  const { data: user } = useQuery({
    queryKey,
    queryFn: () => getUser(userId!),
    enabled: Boolean(userId),
    experimental_prefetchInRender: true,
  });
  const patchUserMutation = useMutation({
    mutationFn: patchUser,
    onMutate: async (updatedUser, context) => {
      await context.client.cancelQueries({ queryKey: ['users'] });
      const previousUsers = context.client.getQueryData(['users']);

      // Optimistically update to the new value
      context.client.setQueryData<User[]>(['users'], (previous) =>
        previous?.map((user) =>
          String(user.id) === userId
            ? ({ ...user, ...updatedUser } as User)
            : user,
        ),
      );
      context.client.setQueryData<User>(
        queryKey,
        (previousUser) =>
          previousUser && ({ ...previousUser, ...updatedUser } as User),
      );
      // Return a result with the snapshotted value
      return { previousUsers };
    },
    onError: (err, _updatedUser, onMutateResult, context) => {
      context.client.setQueryData(['users'], onMutateResult?.previousUsers);
      setMutationError(err);
    },
    onSuccess: async () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      queryClient.invalidateQueries({ queryKey });
      navigate({ to: '/access/users' });
    },
  });
  const updateUser = (values: PartialDeep<User>) => {
    patchUserMutation.mutate(values);
  };
  return (
    <UserModal
      action={canEdit ? <Button>Update User</Button> : undefined}
      onSubmit={updateUser}
      user={user}
      error={mutationError?.message}
      onDismissError={() => setMutationError(undefined)}
      actionDisabled={!user || patchUserMutation.isPending}
      formDisabled={!canEdit || !user}
    />
  );
};
