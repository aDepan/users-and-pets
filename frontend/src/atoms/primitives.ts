import { createElement, forwardRef } from 'react';
import type {
  ComponentPropsWithRef,
  ComponentPropsWithoutRef,
  CSSProperties,
  ElementType,
  ReactElement,
  ReactNode,
} from 'react';

type CssUnitValue = number | string;
type SpaceValue = CssUnitValue | readonly CssUnitValue[];

type PrimitiveBaseProps = {
  as?: ElementType;
  style?: CSSProperties;
  children?: ReactNode;
  m?: SpaceValue;
  mt?: CssUnitValue;
  mr?: CssUnitValue;
  mb?: CssUnitValue;
  ml?: CssUnitValue;
  p?: SpaceValue;
  pt?: CssUnitValue;
  pr?: CssUnitValue;
  pb?: CssUnitValue;
  pl?: CssUnitValue;
  width?: CssUnitValue;
  minWidth?: CssUnitValue;
  maxWidth?: CssUnitValue;
  height?: CssUnitValue;
  minHeight?: CssUnitValue;
  maxHeight?: CssUnitValue;
  fontSize?: CssUnitValue;
  fontWeight?: CSSProperties['fontWeight'];
  fontStyle?: CSSProperties['fontStyle'];
  lineHeight?: CssUnitValue;
  letterSpacing?: CssUnitValue;
  textTransform?: CSSProperties['textTransform'];
  textAlign?: CSSProperties['textAlign'];
  color?: CSSProperties['color'];
  background?: CSSProperties['background'];
  border?: CSSProperties['border'];
  radius?: CssUnitValue;
  shadow?: CSSProperties['boxShadow'];
  gap?: CssUnitValue;
  columnGap?: CssUnitValue;
  rowGap?: CssUnitValue;
  align?: CSSProperties['alignItems'];
  alignSelf?: CSSProperties['alignSelf'];
  justify?: CSSProperties['justifyContent'];
  flex?: CSSProperties['flex'];
  wrap?: CSSProperties['flexWrap'];
};

type PolymorphicRef<TTag extends ElementType> = ComponentPropsWithRef<TTag>['ref'];

export type PrimitiveProps<TTag extends ElementType> = PrimitiveBaseProps &
  Omit<ComponentPropsWithoutRef<TTag>, keyof PrimitiveBaseProps | 'as' | 'style'>;

export type PrimitiveComponent<TDefaultTag extends ElementType> = <TTag extends ElementType = TDefaultTag>(
  props: PrimitiveProps<TTag> & {
    ref?: PolymorphicRef<TTag>;
  },
) => ReactElement | null;

const toCssUnit = (value: CssUnitValue | null | undefined): string | undefined => {
  if (value === null || value === undefined || value === '') return undefined;
  return typeof value === 'number' ? `${value}px` : value;
};

const resolveSpaceValue = (value: SpaceValue | undefined): string | undefined => {
  if (Array.isArray(value)) {
    return value
      .map(item => toCssUnit(item))
      .filter((item): item is string => item !== undefined)
      .join(' ');
  }

  if (typeof value === 'number' || typeof value === 'string') {
    return toCssUnit(value);
  }

  return undefined;
};

const omitUndefined = (styles: CSSProperties): CSSProperties => {
  const nextStyles: CSSProperties = { ...styles };

  for (const key of Object.keys(nextStyles) as Array<keyof CSSProperties>) {
    if (nextStyles[key] === undefined) {
      delete nextStyles[key];
    }
  }

  return nextStyles;
};

export const createPrimitive = <TDefaultTag extends ElementType>(
  defaultTag: TDefaultTag,
  baseStyle: CSSProperties = {},
): PrimitiveComponent<TDefaultTag> => {
  const Primitive = forwardRef<unknown, PrimitiveProps<TDefaultTag>>(function Primitive(props, ref) {
    const {
      as,
      style,
      children,
      m,
      mt,
      mr,
      mb,
      ml,
      p,
      pt,
      pr,
      pb,
      pl,
      width,
      minWidth,
      maxWidth,
      height,
      minHeight,
      maxHeight,
      fontSize,
      fontWeight,
      fontStyle,
      lineHeight,
      letterSpacing,
      textTransform,
      textAlign,
      color,
      background,
      border,
      radius,
      shadow,
      gap,
      columnGap,
      rowGap,
      align,
      alignSelf,
      justify,
      flex,
      wrap,
      ...rest
    } = props as PrimitiveProps<ElementType>;

    const Component = (as ?? defaultTag) as ElementType;
    const primitiveStyle = omitUndefined({
      margin: resolveSpaceValue(m),
      marginTop: toCssUnit(mt),
      marginRight: toCssUnit(mr),
      marginBottom: toCssUnit(mb),
      marginLeft: toCssUnit(ml),
      padding: resolveSpaceValue(p),
      paddingTop: toCssUnit(pt),
      paddingRight: toCssUnit(pr),
      paddingBottom: toCssUnit(pb),
      paddingLeft: toCssUnit(pl),
      width: toCssUnit(width),
      minWidth: toCssUnit(minWidth),
      maxWidth: toCssUnit(maxWidth),
      height: toCssUnit(height),
      minHeight: toCssUnit(minHeight),
      maxHeight: toCssUnit(maxHeight),
      fontSize: toCssUnit(fontSize),
      fontWeight,
      fontStyle,
      lineHeight: toCssUnit(lineHeight),
      letterSpacing: toCssUnit(letterSpacing),
      textTransform,
      textAlign,
      color,
      background,
      border,
      borderRadius: toCssUnit(radius),
      boxShadow: shadow,
      gap: toCssUnit(gap),
      columnGap: toCssUnit(columnGap),
      rowGap: toCssUnit(rowGap),
      alignItems: align,
      alignSelf,
      justifyContent: justify,
      flex,
      flexWrap: wrap,
    });

    const computedStyle = {
      ...baseStyle,
      ...primitiveStyle,
      ...style,
    };

    return createElement(Component, { ref, style: computedStyle, ...rest }, children);
  });

  return Primitive as unknown as PrimitiveComponent<TDefaultTag>;
};
