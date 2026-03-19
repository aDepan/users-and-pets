import { forwardRef } from 'react';
import type { CSSProperties, InputHTMLAttributes } from 'react';

import { useAppTheme } from '../theme-context';
import { Text } from './Text';

export type InputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'children'
> & {
  labelText?: string;
  labelStyle?: CSSProperties;
  inputStyle?: CSSProperties;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ labelText, labelStyle, inputStyle, type = 'text', ...props }, ref) => {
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

    const resolvedInputStyles: CSSProperties = {
      height: '25px',
      borderRadius: '16px',
      border: '1px solid rgba(148, 163, 184, 0.28)',
      padding: '0.9rem 1rem',
      background: theme.surfaces.input,
      color: '#111827',
      boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.55)',
      ...inputStyle,
    };

    const inputElement = (
      <input ref={ref} type={type} style={resolvedInputStyles} {...props} />
    );

    if (!labelText) {
      return inputElement;
    }

    return (
      <label style={resolvedLabelStyles}>
        <Text as='span' fontWeight={600}>
          {labelText}
        </Text>
        {inputElement}
      </label>
    );
  },
);
