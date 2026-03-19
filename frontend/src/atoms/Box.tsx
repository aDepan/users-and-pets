import { createPrimitive } from './primitives';

export const Box = createPrimitive('div');

export type BoxProps = Parameters<typeof Box>[0];
