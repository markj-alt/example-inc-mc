import {
  Button,
  Fieldset,
  Group,
  Modal,
  Notification,
  Skeleton,
  TextInput,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { getUser, patchUser, type User } from 'api/users';
import { useHasPermission } from 'hooks/useHasPermission';
import { useEffect, useState } from 'react';
import { PiWarning } from 'react-icons/pi';
import type { PartialDeep } from 'type-fest';

const UserModal = ({ userId }: { userId: string }) => {
  const navigate = useNavigate();
  const canEdit = useHasPermission({ resourceType: 'user', operation: 'edit' });
  const [mutationError, setMutationError] = useState<Error>();

  // Query logic
  const queryClient = useQueryClient();
  const queryKey = ['user', userId];
  const { data: user, promise } = useQuery({
    queryKey,
    queryFn: () => getUser(userId),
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
            : user
        )
      );
      context.client.setQueryData<User>(
        queryKey,
        (previousUser) =>
          previousUser && ({ ...previousUser, ...updatedUser } as User)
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
    onSettled: () => {
      form.reset();
    },
  });

  // Form logic
  const form = useForm<PartialDeep<User>>({
    mode: 'uncontrolled',
    initialValues: {
      name: '',
      username: '',
      email: '',
      address: {
        street: '',
        suite: '',
        city: '',
        zipcode: '',
      },
    },
  });
  // Set initial values, effect only needs to run once
  useEffect(() => {
    async function setInitialData() {
      const user = await promise;
      form.setInitialValues(user);
      form.reset();
    }
    setInitialData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const updateUser = (values: typeof form.values) => {
    patchUserMutation.mutate(values);
  };

  return (
    <>
      <Modal
        opened
        onClose={() => navigate({ to: '/access/users' })}
        title={user ? user.name : <Skeleton>Typical Name</Skeleton>}
      >
        {mutationError && (
          <Notification
            color="red"
            title="Error"
            withBorder
            onClose={() => setMutationError(undefined)}
            icon={<PiWarning />}
          >
            {mutationError.message}
          </Notification>
        )}
        <form onSubmit={form.onSubmit(updateUser)}>
          <Fieldset legend="Profile Info" disabled={!user || !canEdit}>
            {['name', 'username', 'email'].map((key) => (
              <TextInput
                withAsterisk
                label={key}
                key={form.key(key)}
                {...form.getInputProps(key)}
              />
            ))}
          </Fieldset>

          <Fieldset legend="Address" disabled={!user || !canEdit}>
            {['street', 'suite', 'city', 'zipcode'].map((key) => (
              <TextInput
                withAsterisk
                label={key}
                key={form.key(`address.${key}`)}
                {...form.getInputProps(`address.${key}`)}
              />
            ))}
          </Fieldset>
          {canEdit && (
            <Group justify="flex-end" mt="md">
              <Button
                type="submit"
                disabled={
                  !user || patchUserMutation.isPending || !form.isDirty()
                }
              >
                Update User
              </Button>
            </Group>
          )}
        </form>
      </Modal>
    </>
  );
};

export default UserModal;
