import { createPrimitive } from './primitives';

export const Flex = createPrimitive('div', {
  display: 'flex',
  flexDirection: 'row',
});

export type FlexProps = Parameters<typeof Flex>[0];
