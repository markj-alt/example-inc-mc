import { useQuery, type UseQueryOptions } from '@tanstack/react-query';
import { useSelf } from './useSelf';
import { getAllPermissions, type Permission } from 'api/permissions';

type UsePermissionsQueryOptions = Omit<
  UseQueryOptions<Permission[]>,
  'queryKey' | 'queryFn'
>;
export function usePermissionsQuery(queryOptions?: UsePermissionsQueryOptions) {
  const { id: userId } = useSelf();
  return useQuery({
    ...queryOptions,
    queryKey: ['allPermissions', userId],
    queryFn: () => getAllPermissions(userId),
  });
}
