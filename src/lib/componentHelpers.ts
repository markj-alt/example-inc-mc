import {
  Children,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from 'react';

export const getChildrenOfType = (
  children: ReactNode,
  type: ReactElement['type'],
) =>
  Children.toArray(children).find(
    (child) => isValidElement(child) && child.type === type,
  );
