export interface Permission {
  resourceType: 'user' | 'team' | 'role';
  operation: 'view' | 'create' | 'edit' | 'delete';
}

// TODO: replace placeholder with API call
export async function getAllPermissions(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _userId: string,
): Promise<Permission[]> {
  return Promise.resolve([
    { resourceType: 'user', operation: 'view' },
    { resourceType: 'user', operation: 'create' },
    { resourceType: 'user', operation: 'edit' },
    { resourceType: 'user', operation: 'delete' },
    { resourceType: 'team', operation: 'view' },
    { resourceType: 'role', operation: 'view' },
  ]);
}
