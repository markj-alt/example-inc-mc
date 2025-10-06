import type { Permission } from 'api/permissions';
import { usePermissionsQuery } from './usePermissionsQuery';

/**
 * useHasPermission checks logged in user for a given permission
 * @param permission the permission being checked
 * @returns `true` if currently logged in user has the checked permission
 */
export function useHasPermission(permission: Permission): boolean {
  const { isPending, error, data } = usePermissionsQuery();
  if (isPending) {
    // TODO: re-evaluate if we need to return a pending state
    return false;
  }
  if (error) {
    console.error('Failed to fetch user permissions', error);
    throw new Error('Failed to fetch user permissions');
  }
  return (
    data.findIndex(
      (p) =>
        p.resourceType === permission.resourceType &&
        p.operation === permission.operation,
    ) !== -1
  );
}
