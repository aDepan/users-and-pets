import { forwardRef } from 'react';
import type { CSSProperties, SelectHTMLAttributes } from 'react';

import { useAppTheme } from '../theme-context';
import { Text } from './Text';

export type SelectOption = {
  label: string;
  value: string;
  disabled?: boolean;
};

export type FormSelectProps = Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  'children'
> & {
  labelText?: string;
  labelStyle?: CSSProperties;
  selectStyle?: CSSProperties;
  options: SelectOption[];
};

const chevronIcon = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 18 18' fill='none'%3E%3Cpath d='M4.5 6.75 9 11.25l4.5-4.5' stroke='%235b6b82' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`;

export const FormSelect = forwardRef<HTMLSelectElement, FormSelectProps>(
  ({ labelText, labelStyle, selectStyle, options, multiple = false, ...props }, ref) => {
    const { theme } = useAppTheme();

    const resolvedLabelStyles: CSSProperties = {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.55rem',
      color: theme.colors.textMuted,
      fontWeight: 600,
      flex: 1,
      ...labelStyle,
    };

    const resolvedSelectStyle: CSSProperties = {
      width: '100%',
      minHeight: multiple ? '140px' : '54px',
      borderRadius: '16px',
      border: '1px solid rgba(148, 163, 184, 0.28)',
      padding: multiple ? '0.75rem 0.85rem' : '0.9rem 3rem 0.9rem 1rem',
      background: theme.surfaces.input,
      color: '#111827',
      boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.55)',
      appearance: multiple ? undefined : 'none',
      WebkitAppearance: multiple ? undefined : 'none',
      MozAppearance: multiple ? undefined : 'none',
      backgroundImage: multiple ? undefined : chevronIcon,
      backgroundRepeat: 'no-repeat',
      backgroundPosition: multiple ? undefined : 'right 1rem center',
      backgroundSize: multiple ? undefined : '18px 18px',
      cursor: 'pointer',
      ...selectStyle,
    };

    const selectElement = (
      <select ref={ref} multiple={multiple} style={resolvedSelectStyle} {...props}>
        {options.map(option => (
          <option
            key={`${option.value}-${option.label}`}
            value={option.value}
            disabled={option.disabled}
          >
            {option.label}
          </option>
        ))}
      </select>
    );

    if (!labelText) {
      return selectElement;
    }

    return (
      <label style={resolvedLabelStyles}>
        <Text as='span' fontWeight={600}>
          {labelText}
        </Text>
        {selectElement}
      </label>
    );
  },
);
