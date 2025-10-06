import { NavLink } from '@mantine/core';
import { Link, useRouterState } from '@tanstack/react-router';
import { useHasPermission } from 'hooks/useHasPermission';

type NavItem = {
  label: string;
  to?: string;
  hidden?: boolean;
  children?: NavItem[];
  opened?: () => boolean;
};

const AppNav = () => {
  // TODO: Tie hidden directly to route static data without needing to specify permissions
  // in multiple places
  const {location} = useRouterState();
  const navStructure: Array<NavItem> = [
    { label: 'Home', to: '/' },
    {
      label: 'Analytics',
      opened: () => location.pathname.startsWith('/analytics'),
      children: [
        { label: 'Dashboards', to: '/analytics/dashboards' },
        { label: 'Monitoring', to: '/analytics/monitoring' },
        { label: 'Alerts', to: '/analytics/alerts' },
        { label: 'Logs', to: '/analytics/logs' },
      ],
    },
    {
      label: 'Access Management',
      opened: () => location.pathname.startsWith('/access'),
      children: [
        {
          label: 'Users',
          to: '/access/users',
          hidden: !useHasPermission({
            resourceType: 'user',
            operation: 'view',
          }),
        },
        {
          label: 'Teams',
          to: '/access/teams',
          hidden: !useHasPermission({
            resourceType: 'team',
            operation: 'view',
          }),
        },
        {
          label: 'Roles',
          to: '/access/roles',
          hidden: !useHasPermission({
            resourceType: 'role',
            operation: 'view',
          }),
        },
      ],
    },
  ];
  return (
    <>
      {navStructure
        .filter(({ hidden }) => !hidden)
        .map(({ to, label, children, opened }, i) => (
          <NavLink
            key={i}
            component={to ? Link : undefined}
            to={to}
            label={label}
            defaultOpened={opened && opened()}
          >
            {children &&
              children
                .filter(({ hidden }) => !hidden)
                .map(({ to, label }, i) => (
                  <NavLink
                    key={i}
                    component={to ? Link : undefined}
                    to={to}
                    label={label}
                  />
                ))}
          </NavLink>
        ))}
    </>
  );
};

export default AppNav;
