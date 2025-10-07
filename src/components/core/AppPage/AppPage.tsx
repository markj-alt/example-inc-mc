import { type ReactNode } from 'react';
import { Flex, Group, Title } from '@mantine/core';
import { getChildrenOfType } from 'lib/componentHelpers';

export const AppPage = ({ children }: { children: ReactNode }) => {
  const title = getChildrenOfType(children, AppPage.Title);
  const actions = getChildrenOfType(children, AppPage.Actions);
  const content = getChildrenOfType(children, AppPage.Content);
  return (
    <>
      <Flex direction={'column'} gap={'md'} flex={1}>
        <Group justify="space-between">
          {title}
          <Group justify="flex-end">{actions}</Group>
        </Group>
        {content}
      </Flex>
    </>
  );
};

AppPage.Title = ({ children }: { children: ReactNode }) =>
  typeof children === 'string' ? <Title order={3}>{children}</Title> : children;
AppPage.Actions = ({ children }: { children: ReactNode }) => children;
AppPage.Content = ({ children }: { children: ReactNode }) => children;
