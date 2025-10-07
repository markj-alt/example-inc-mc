import {
  Button,
  Fieldset,
  Group,
  Modal,
  Notification,
  TextInput,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { useNavigate } from '@tanstack/react-router';
import { type User } from 'api/users';
import { useEffect, useState, type ReactNode } from 'react';
import { PiWarning } from 'react-icons/pi';
import type { PartialDeep } from 'type-fest';

type UserModalProps = {
  title?: string;
  user?: User;
  action?: ReactNode;
  onSubmit?: (user: PartialDeep<User>) => void;
  error?: string;
  onDismissError?: () => void;
  actionDisabled?: boolean;
  formDisabled?: boolean;
};

const UserModal = ({
  title,
  user,
  action,
  onSubmit,
  error,
  onDismissError,
  actionDisabled,
  formDisabled,
}: UserModalProps) => {
  const navigate = useNavigate();
  const [currentUserId, setCurrentUserId] = useState<number>();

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
  useEffect(() => {
    if (user && user.id !== currentUserId) {
      setCurrentUserId(user.id);
      form.setInitialValues(user);
      form.reset();
    }
  }, [user, form, currentUserId]);

  return (
    <Modal
      opened
      onClose={() => navigate({ to: '/access/users' })}
      title={title || user?.name || ''}>
      {error && (
        <Notification
          color="red"
          title="Error"
          withBorder
          onClose={onDismissError}
          icon={<PiWarning />}>
          {error}
        </Notification>
      )}
      <form onSubmit={onSubmit && form.onSubmit(onSubmit)}>
        <Fieldset legend="Profile Info" disabled={formDisabled}>
          {['name', 'username', 'email'].map((key) => (
            <TextInput
              withAsterisk
              label={key}
              key={form.key(key)}
              {...form.getInputProps(key)}
            />
          ))}
        </Fieldset>

        <Fieldset legend="Address" disabled={formDisabled}>
          {['street', 'suite', 'city', 'zipcode'].map((key) => (
            <TextInput
              withAsterisk
              label={key}
              key={form.key(`address.${key}`)}
              {...form.getInputProps(`address.${key}`)}
            />
          ))}
        </Fieldset>
        {action && (
          <Group justify="flex-end" mt="md">
            <Button type="submit" disabled={actionDisabled || !form.isDirty()}>
              Update User
            </Button>
          </Group>
        )}
      </form>
    </Modal>
  );
};

export default UserModal;
