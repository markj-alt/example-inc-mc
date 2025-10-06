import { useQuery } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { useHasPermission } from './useHasPermission';
import type { Permission } from 'api/permissions';

vitest.mock('@tanstack/react-query', async (importOriginal) => {
  const original =
    await importOriginal<typeof import('@tanstack/react-query')>();
  return { ...original, useQuery: vitest.fn() };
});

const userPermissions = [
  { resourceType: 'role', operation: 'view' },
  { resourceType: 'role', operation: 'create' },
];
const allowedPermission: Permission = {
  resourceType: 'role',
  operation: 'view',
};
const forbiddenPermission: Permission = {
  resourceType: 'role',
  operation: 'delete',
};

describe('useHasPermission', () => {
  beforeEach(() => {
    vitest.restoreAllMocks();
  });
  it("returns `true` when the passed permission matches one of the user's permissions", async () => {
    vi.mocked(useQuery<Permission[]>).mockReturnValue({
      data: userPermissions,
      isLoading: false,
      isError: false,
      isSuccess: true,
    } as ReturnType<typeof useQuery<Permission[]>>);
    const { result } = renderHook(() => useHasPermission(allowedPermission));
    await waitFor(() => expect(result.current).toBe(true));
  });
  it("returns `false` when the passed permission does not match one of the user's permissions", async () => {
    vi.mocked(useQuery<Permission[]>).mockReturnValue({
      data: userPermissions,
      isLoading: false,
      isError: false,
      isSuccess: true,
    } as ReturnType<typeof useQuery<Permission[]>>);
    const { result } = renderHook(() => useHasPermission(forbiddenPermission));
    await waitFor(() => expect(result.current).toBe(false));
  });
  // it.skip('throws an error when the permission query has an error', async () => {
  //   vi.mocked(useQuery<Permission[]>).mockReturnValue({
  //     data: undefined,
  //     isLoading: false,
  //     isError: true,
  //     error: new Error('request failed'),
  //     isSuccess: false,
  //   } as ReturnType<typeof useQuery<Permission[]>>);
  //   expect(() => useHasPermission(forbiddenPermission)).toThrowError();
  // });
});
