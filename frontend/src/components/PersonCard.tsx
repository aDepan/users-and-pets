import React, { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';

import { useAppTheme } from '../theme-context';
import { Box, Flex, Image, Text } from '../atoms';
import type { User } from '../types';
import { NATIONALITIES } from '../constants';

const imageFrameStyles: CSSProperties = {
  overflow: 'hidden',
  borderRadius: '18px',
  aspectRatio: '4 / 3',
  background: 'linear-gradient(135deg, #f8fafc, #e2e8f0)',
};

const detailsRowStyles: CSSProperties = {
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  gap: '0.75rem',
};

const petsSectionStyles: CSSProperties = {
  marginTop: 'auto',
  paddingTop: '1rem',
  borderTop: '1px solid rgba(148, 163, 184, 0.22)',
};

type Props = {
  user: User;
};

const getCountry = (user: User) => {
  return NATIONALITIES[user.country as string] ?? user.country ?? 'Unknown';
};

export const PersonCard: React.FC<Props> = ({ user }) => {
  const { theme, isNarrow } = useAppTheme();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const details = [
    { label: 'Email', value: user.email },
    { label: 'Phone', value: user.phone },
    { label: 'Gender', value: user.gender },
    { label: 'Age', value: user.dob?.age ? String(user.dob.age) : undefined },
  ].filter(detail => detail.value);

  useEffect(() => {
    const node = cardRef.current;
    if (!node || typeof node.animate !== 'function') return;

    const animation = node.animate(
      [
        { opacity: 0, transform: 'translateY(16px) scale(0.985)' },
        { opacity: 1, transform: 'translateY(0) scale(1)' },
      ],
      {
        duration: 320,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        fill: 'both',
      },
    );

    return () => animation.cancel();
  }, [user.id]);

  const cardStyles: CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    width: isNarrow ? 'auto' : '100%',
    maxWidth: '350px',
    padding: '1.2rem',
    borderRadius: '22px',
    background: 'rgba(255, 255, 255, 0.9)',
    border: '1px solid rgba(255, 255, 255, 0.8)',
    boxShadow: '0 18px 42px rgba(148, 163, 184, 0.16)',
    transformOrigin: 'center top',
  };

  const countryBadgeStyles: CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    marginTop: '0.45rem',
    padding: '0.3rem 0.65rem',
    borderRadius: '999px',
    background: '#e0f2fe',
    color: '#0f4c81',
    width: 'fit-content',
  };

  return (
    <Box as='article' ref={cardRef} style={cardStyles}>
      <Flex align='flex-start' justify='space-between' gap='0.9rem'>
        <Box style={{ minWidth: 0, flex: 1 }}>
          <Text
            as='h2'
            fontSize='1.05rem'
            fontWeight={800}
            lineHeight='1.2'
            style={{ margin: 0, overflowWrap: 'anywhere' }}
          >
            {user.name}
          </Text>
          <Text
            as='span'
            fontSize='0.86rem'
            fontWeight={700}
            style={countryBadgeStyles}
          >
            {getCountry(user)}
          </Text>
        </Box>
      </Flex>

      {details.length ? (
        <Flex gap='0.65rem' style={{ flexDirection: 'column' }}>
          {details.map(detail => (
            <Flex key={detail.label} style={detailsRowStyles}>
              <Text
                as='span'
                color={theme.colors.textMuted}
                fontSize='0.75rem'
                fontWeight={700}
              >
                {detail.label}
              </Text>
              <Text
                as='span'
                fontSize='0.82rem'
                textAlign='right'
                style={{ overflowWrap: 'anywhere', wordBreak: 'break-word' }}
              >
                {detail.value}
              </Text>
            </Flex>
          ))}
        </Flex>
      ) : null}

      {user.petImage && (
        <Box style={petsSectionStyles}>
          <Text mb='0.65rem' fontWeight={700} fontSize='0.9rem'>
            Pets
          </Text>
          <Box style={imageFrameStyles}>
            <Image
              src={user.petImage}
              alt={`${user.name}'s pet`}
              imageStyle={{ display: 'block' }}
            />
          </Box>
        </Box>
      )}
    </Box>
  );
};
