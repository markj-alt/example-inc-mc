import { fullAppRender, screen } from 'test/utils';
import userEvent from '@testing-library/user-event';
import AppNav from './AppNav';
import { usePermissionsQuery } from 'hooks/usePermissionsQuery';

vitest.mock('hooks/usePermissionsQuery', () => ({
  usePermissionsQuery: vitest.fn(),
}));

describe('AppNav', () => {
  beforeEach(() => {
    vi.mocked(usePermissionsQuery).mockReturnValue({
      data: [],
      promise: Promise.resolve([]),
      isLoading: false,
      isError: false,
      isSuccess: true,
    } as unknown as ReturnType<typeof usePermissionsQuery>);
  });
  it('should always display Home', async () => {
    await fullAppRender(<AppNav />);
    screen.logTestingPlaygroundURL();
    await screen.findByRole('link', { name: 'Home' });
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
  });
  it('should only display nav items if user has correct permissions', async () => {
    // Setup test permissions
    const permissions = [{ resourceType: 'user', operation: 'view' }];
    vi.mocked(usePermissionsQuery).mockReturnValue({
      data: permissions,
      promise: Promise.resolve(permissions),
      isLoading: false,
      isError: false,
      isSuccess: true,
    } as ReturnType<typeof usePermissionsQuery>);

    await fullAppRender(<AppNav />);
    await screen.findByText('Access Management');
    await userEvent.click(screen.getByText('Access Management'));
    await screen.findByRole('link', { name: 'Users' });
    expect(screen.getByRole('link', { name: 'Users' })).toBeInTheDocument();
    expect(
      await screen.queryByRole('link', { name: 'Roles' }),
    ).not.toBeInTheDocument();
  });
});
