import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createRouter } from '@tanstack/react-router';
import {
  QueryClient,
  QueryClientProvider,
  type QueryClientConfig,
} from '@tanstack/react-query';
import { MantineProvider } from '@mantine/core';
import { routeTree } from './routeTree.gen';
import type { Permission } from 'api/permissions';

import '@mantine/core/styles.css';
import './index.css';
import { RouterWithContextProvider } from 'components/core/RouterWithContextProvider/RouterWithContextProvider';

const queryClientConfig: QueryClientConfig = {
  defaultOptions: {
    queries: {
      retry: !import.meta.env.VITE_API_ERROR_RATE, // If we're simulating an error rate, don't retry queries
    },
    mutations: {
      retry: !import.meta.env.VITE_API_ERROR_RATE, // If we're simulating an error rate, don't retry mutations
    },
  },
};
const queryClient = new QueryClient(queryClientConfig);
const router = createRouter({
  routeTree,
  context: { requiredPermissions: [], userPermissions: [] },
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
  interface StaticDataRouteOption {
    requiredPermissions?: Permission[];
  }
}

// Render the app
const rootElement = document.getElementById('root')!;
if (!rootElement.innerHTML) {
  const root = createRoot(rootElement);
  root.render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <MantineProvider>
          <RouterWithContextProvider router={router} />
        </MantineProvider>
      </QueryClientProvider>
    </StrictMode>,
  );
}
