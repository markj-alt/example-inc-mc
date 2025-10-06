import { use } from 'react';
import { RouterProvider, type Router } from '@tanstack/react-router';
import { usePermissionsQuery } from 'hooks/usePermissionsQuery';
import type { routeTree } from 'routeTree.gen';

export function RouterWithContextProvider({
  router,
}: {
  router: Router<typeof routeTree>;
}) {
  const { promise } = usePermissionsQuery({
    experimental_prefetchInRender: true,
  });
  const userPermissions = use(promise);
  return <RouterProvider router={router} context={{ userPermissions }} />;
}
