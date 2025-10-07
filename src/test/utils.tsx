import { type ReactElement, type ReactNode } from 'react';
import { act, render, type RenderOptions } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  createRootRoute,
  createRouter,
  RouterProvider,
  Outlet,
  createRoute,
} from '@tanstack/react-router';
import { MantineProvider } from '@mantine/core';
import { routeTree } from 'routeTree.gen';
import { RouterWithContextProvider } from 'components/core/RouterWithContextProvider/RouterWithContextProvider';

// Define matchMedia property which is missing from JSDOM - https://jestjs.io/docs/manual-mocks#mocking-methods-which-are-not-implemented-in-jsdom
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(), // Deprecated
    removeListener: vi.fn(), // Deprecated
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

export const testQueryClient = new QueryClient();
const testingRouter = createRouter({
  defaultPendingMinMs: 0,
  routeTree,
  context: { requiredPermissions: [], userPermissions: [] },
});

export const waitForMutations = async () =>
  await new Promise<void>((res) =>
    setInterval(() => testQueryClient.isMutating() === 0 && res(), 10),
  );

export const waitForFetches = async () =>
  await new Promise<void>((res) =>
    setInterval(() => testQueryClient.isFetching() === 0 && res(), 10),
  );

// eslint-disable-next-line react-refresh/only-export-components
const WithShallowRouter = ({ children }: { children: ReactNode }) => {
  const rootRoute = createRootRoute({
    component: () => <Outlet />,
  });
  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: () => <>{children}</>,
  });
  const routeTree = rootRoute.addChildren([indexRoute]);
  const shallowRouter = createRouter({ routeTree });
  return (
    <QueryClientProvider client={testQueryClient}>
      <MantineProvider>
        <RouterProvider router={shallowRouter} />
      </MantineProvider>
    </QueryClientProvider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
const WithFullRouter = () => {
  return (
    <QueryClientProvider client={testQueryClient}>
      <MantineProvider>
        <RouterWithContextProvider router={testingRouter} />
      </MantineProvider>
    </QueryClientProvider>
  );
};

const customRender = async (ui: ReactElement, options: RenderOptions = {}) => {
  const { wrapper, ...rest } = options;
  let component: ReturnType<typeof render>;
  await act(async () => {
    component = render(ui, { wrapper: wrapper || WithShallowRouter, ...rest });
  });
  return component!;
};

const shallowRender = async (
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>,
) => {
  return customRender(ui, { ...options, wrapper: WithShallowRouter });
};

const fullAppRender = async (
  ui: ReactElement,
  options: Omit<RenderOptions, 'wrapper'> & {
    initialRoute?: Parameters<typeof testingRouter.navigate>[0];
  } = {},
) => {
  const { initialRoute, ...rest } = options;
  const component = await customRender(ui, {
    wrapper: WithFullRouter,
    ...rest,
  });
  // Wait for any unsettled queries before navigating
  await waitForFetches();
  if (initialRoute) {
    await act(() => testingRouter.navigate(initialRoute));
  }
  return component;
};

// eslint-disable-next-line react-refresh/only-export-components
export * from '@testing-library/react';
export { fullAppRender, shallowRender as render };
