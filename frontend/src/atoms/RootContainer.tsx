import React from 'react';

import { useAppTheme } from '../theme-context';
import { Box } from './Box';
import type { BoxProps } from './Box';

export type RootContainerProps = BoxProps;

export function RootContainer({ children, style, ...props }: RootContainerProps) {
  const { theme } = useAppTheme();

  return (
    <Box
      as='main'
      style={{
        minHeight: '100vh',
        minWidth: '320px',
        color: theme.colors.text,
        fontFamily: theme.typography.fontFamily,
        lineHeight: theme.typography.lineHeight,
        fontWeight: theme.typography.fontWeight,
        background: theme.surfaces.page,
        fontSynthesis: 'none',
        textRendering: 'optimizeLegibility',
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
        ...style,
      }}
      {...props}
    >
      {children}
    </Box>
  );
}
