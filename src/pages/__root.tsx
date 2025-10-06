import { ErrorBoundary } from 'react-error-boundary';
import {
  createRootRouteWithContext,
  Outlet,
  redirect,
} from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
import {
  AppShell,
  Burger,
  Container,
  Group,
  Notification,
  Title,
  Typography,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { PiWarning } from 'react-icons/pi';
import AppNav from 'components/core/AppNav/AppNav';
import type { Permission } from 'api/permissions';
import classes from './root.module.css';

export interface RouterContext {
  userPermissions: Permission[];
  requiredPermissions: Permission[];
}

const FallbackRender = ({ error }: { error: Error }) => (
  <Container w={'100%'}>
    <Notification
      color="red"
      title="Error"
      withBorder
      withCloseButton={false}
      icon={<PiWarning />}
    >
      {error.message}
    </Notification>
  </Container>
);

const RootLayout = () => {
  const [opened, { toggle }] = useDisclosure();

  return (
    <div className={classes.appContainer}>
      <Typography>
        <ErrorBoundary fallbackRender={FallbackRender}>
          <AppShell
            header={{ height: 60 }}
            navbar={{
              width: 300,
              breakpoint: 'sm',
              collapsed: { mobile: !opened },
            }}
            padding="md"
          >
            <AppShell.Header>
              <Group h="100%" px="md">
                <Burger
                  opened={opened}
                  onClick={toggle}
                  hiddenFrom="sm"
                  size="sm"
                />
                <Title order={1} m={0}>
                  Example Inc.
                </Title>
              </Group>
            </AppShell.Header>
            <AppShell.Navbar p="md">
              <AppNav />
            </AppShell.Navbar>
            <AppShell.Main display={'flex'}>
              <ErrorBoundary fallbackRender={FallbackRender}>
                <Outlet />
              </ErrorBoundary>
            </AppShell.Main>
          </AppShell>
          <TanStackRouterDevtools />
        </ErrorBoundary>
      </Typography>
    </div>
  );
};

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootLayout,
  async beforeLoad({ context, matches }) {
    const userPermissions = context.userPermissions;
    const comparePermissions = (p1: Permission, p2: Permission) =>
      p1.operation === p2.operation && p1.resourceType === p2.resourceType;
    matches.forEach((match) =>
      match.staticData.requiredPermissions?.forEach((requiredPermission) => {
        if (
          userPermissions.findIndex((userPermission) =>
            comparePermissions(userPermission, requiredPermission)
          ) === -1
        ) {
          // User is missing a required permission from a matched route
          // Redirect to /
          throw redirect({
            to: '/',
          });
        }
      })
    );
  },
});
