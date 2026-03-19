import { createPrimitive } from './primitives';

export const Text = createPrimitive('p', {
  margin: 0,
});

export type TextProps = Parameters<typeof Text>[0];
