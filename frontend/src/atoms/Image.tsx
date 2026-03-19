import { forwardRef } from 'react';
import type { CSSProperties, ImgHTMLAttributes } from 'react';

const imageStyles: CSSProperties = {
  display: 'block',
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  maxWidth: '100%',
};

export type ImageProps = Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  'children'
> & {
  imageStyle?: CSSProperties;
};

export const Image = forwardRef<HTMLImageElement, ImageProps>(function Image(
  { imageStyle, alt = '', ...props },
  ref,
) {
  return (
    <img
      ref={ref}
      alt={alt}
      style={{ ...imageStyles, ...imageStyle }}
      {...props}
    />
  );
});
