import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';

import { createPrimitive } from './primitives';

const ButtonBase = createPrimitive('button', {
  border: '1px solid transparent',
  borderRadius: '16px',
  minHeight: '54px',
  padding: '0.85rem 1.1rem',
  fontWeight: 700,
});

export type ButtonProps = Omit<
  ComponentPropsWithoutRef<typeof ButtonBase>,
  'children'
> & {
  text?: string;
  loadingText?: string;
  loading?: boolean;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      text,
      loadingText = 'Loading...',
      loading = false,
      disabled,
      type = 'button',
      children,
      ...props
    },
    ref,
  ) => {
    return (
      <ButtonBase
        ref={ref}
        type={type}
        disabled={disabled ?? loading}
        {...props}
      >
        {loading ? loadingText : (text ?? children)}
      </ButtonBase>
    );
  },
);
