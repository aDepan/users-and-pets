import React, { useMemo, useState } from 'react';

import { useAppTheme } from '../theme-context';
import { Flex, Box, Button, Input, FormSelect, Text } from '../atoms';
import { NATIONALITIES } from '../constants';

const countries = ['All', ...Object.keys(NATIONALITIES)];
const countryOptions = countries.map(country => ({
  value: country,
  label: NATIONALITIES[country] ?? country,
}));
const MAX_RESULTS = 5000;

type Props = {
  loading: boolean;
  countryFilter: string;
  limitInput: string;
  onCountryChange: (value: string) => void;
  onLimitChange: (value: string) => void;
  handleFetchAndSetUsers: () => void;
};

export const FetchFilters: React.FC<Props> = ({
  loading,
  countryFilter,
  limitInput,
  onCountryChange,
  onLimitChange,
  handleFetchAndSetUsers,
}) => {
  const { theme, isNarrow } = useAppTheme();
  const [limitMessage, setLimitMessage] = useState('');

  const controlsPanelStyles = useMemo(
    () => ({
      marginTop: '1.75rem',
      padding: '1.4rem',
      borderRadius: '28px',
      background: theme.surfaces.panel,
      border: `1px solid ${theme.colors.panelBorder}`,
      boxShadow: theme.shadows.panel,
      backdropFilter: 'blur(18px)',
    }),
    [theme],
  );

  const fieldContainerStyle = {
    flex: isNarrow ? '1 1 100%' : '1 1 0',
    minWidth: isNarrow ? '100%' : 0,
  };

  const buttonContainerStyle = {
    flex: isNarrow ? '1 1 100%' : '1 1 220px',
    minWidth: isNarrow ? '100%' : '220px',
    marginTop: isNarrow ? '1.25rem' : '2rem',
  };

  const handleLimitInputChange = (value: string) => {
    if (!value) {
      onLimitChange(value);
      setLimitMessage('');
      return;
    }

    const parsed = Number.parseInt(value, 10);

    if (Number.isFinite(parsed) && parsed > MAX_RESULTS) {
      onLimitChange(String(MAX_RESULTS));
      setLimitMessage(`Maximum allowed value is ${MAX_RESULTS}.`);
      return;
    }

    onLimitChange(value);
    setLimitMessage('');
  };

  return (
    <Box as='section' style={controlsPanelStyles}>
      <Text
        as='p'
        fontSize='0.8rem'
        fontWeight={700}
        textTransform='uppercase'
        letterSpacing='0.16em'
        color={theme.colors.accent}
      >
        Fetch Tools
      </Text>
      <Text mt='0.5rem' color={theme.colors.textMuted} fontSize='0.98rem'>
        Set the values you want, then fetch people manually. We do not load
        records on page open, so this panel is your request tool rather than a
        live filter.
      </Text>

      <Flex
        mt='1.15rem'
        gap='1.25rem'
        wrap='wrap'
        style={{
          flexDirection: isNarrow ? 'column' : 'row',
          alignItems: 'flex-start',
        }}
      >
        <Box style={fieldContainerStyle}>
          <FormSelect
            labelText='Country to request'
            value={countryFilter}
            onChange={event => onCountryChange(event.target.value)}
            options={countryOptions}
            labelStyle={{ width: '100%' }}
          />
        </Box>

        <Box style={fieldContainerStyle}>
          <Input
            labelText='Number of users'
            type='number'
            min='1'
            max='5000'
            step='1'
            value={limitInput}
            onChange={event => handleLimitInputChange(event.target.value)}
            placeholder='12'
            labelStyle={{ width: '100%' }}
          />
          {limitMessage ? (
            <Text mt='0.5rem' color={theme.colors.danger} fontSize='0.82rem'>
              {limitMessage}
            </Text>
          ) : null}
        </Box>

        <Box style={buttonContainerStyle}>
          <Button
            onClick={handleFetchAndSetUsers}
            loading={loading}
            text='Fetch persons'
            loadingText='Fetching...'
            width='100%'
            color='#fff'
            background='linear-gradient(135deg, #24324a, #3b4f6b)'
            shadow='0 18px 36px rgba(59, 79, 107, 0.22)'
            style={{
              cursor: loading ? 'progress' : 'pointer',
              opacity: loading ? 0.75 : 1,
            }}
          />
        </Box>
      </Flex>
    </Box>
  );
};
