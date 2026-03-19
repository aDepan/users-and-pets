import React from 'react';

import { useAppTheme } from '../theme-context';
import { Box, Text } from '../atoms';

export const PageHeader: React.FC<{}> = () => {
  const { theme } = useAppTheme();

  return (
    <Box
      as='section'
      style={{
        padding: '2rem',
        border: `1px solid ${theme.colors.outline}`,
        borderRadius: '28px',
        background:
          'linear-gradient(135deg, rgba(255, 255, 255, 0.94), rgba(255, 248, 235, 0.88))',
        boxShadow: '0 24px 80px rgba(15, 23, 42, 0.08)',
      }}
    >
      <Text
        as='p'
        mb='0.75rem'
        style={{
          textTransform: 'uppercase',
          letterSpacing: '0.18em',
          fontSize: '0.72rem',
          color: theme.colors.accent,
          fontWeight: 700,
        }}
      >
        Random People Directory
      </Text>
      <Box fontSize='24px' fontWeight='800'>
        Users and their pets, all in one place.
      </Box>
    </Box>
  );
};
