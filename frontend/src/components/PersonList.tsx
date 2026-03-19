import React, { useEffect, useMemo, useRef } from 'react';

import { useAppTheme } from '../theme-context';
import { Box, Text } from '../atoms';
import { PersonCard } from './PersonCard';
import type { User } from '../types';

type Props = {
  users: User[];
  hasMore: boolean;
  loadingMore: boolean;
  onLoadMore: () => void;
};

export const PersonList: React.FC<Props> = ({
  users,
  hasMore,
  loadingMore,
  onLoadMore,
}) => {
  const { isNarrow, theme } = useAppTheme();
  const preloadRef = useRef<HTMLDivElement | null>(null);

  const cardGridStyles = useMemo(
    () => ({
      marginTop: '1.75rem',
      display: 'grid',
      gridTemplateColumns: isNarrow ? '1fr' : 'repeat(3, 1fr)',
      columnGap: '1.35rem',
      rowGap: '1.5rem',
      justifyContent: 'center',
    }),
    [isNarrow],
  );

  useEffect(() => {
    if (!hasMore || loadingMore) return undefined;
    if (typeof window === 'undefined') return undefined;

    const node = preloadRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      entries => {
        if (entries[0]?.isIntersecting) {
          onLoadMore();
        }
      },
      {
        rootMargin: '180px 0px',
      },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, loadingMore, onLoadMore, users.length]);

  const preloadIndex = hasMore ? Math.max(Math.floor(users.length / 2), 0) : -1;

  return (
    <>
      <Box as='section' style={cardGridStyles}>
        {users.map((user, index) => (
          <Box
            key={`${user.id}-${index}`}
            ref={index === preloadIndex ? preloadRef : undefined}
          >
            <PersonCard user={user} />
          </Box>
        ))}
      </Box>

      {loadingMore ? (
        <Text mt='1.25rem' textAlign='center' color={theme.colors.textMuted}>
          Loading more people...
        </Text>
      ) : null}
    </>
  );
};
