import { style, createVar } from '@vanilla-extract/css';
import { theme } from '../../../../../themes/theme.css';

export const buttonBgColor = createVar();
export const buttonTextColor = createVar();
export const buttonBorderColor = createVar();

export const button = style({
  vars: {
    [buttonBgColor]: theme.colors.background,
    [buttonTextColor]: theme.colors.text,
    [buttonBorderColor]: theme.colors.border,
  },
  padding: `${theme.spacing.sm} ${theme.spacing.md}`,
  fontSize: theme.typography.fontSize.md,
  fontWeight: theme.typography.fontWeight.medium,
  borderRadius: theme.borderRadius.md,
  border: `1px solid ${buttonBorderColor}`,
  backgroundColor: buttonBgColor,
  color: buttonTextColor,
  cursor: 'pointer',
});

export const primaryButton = style({
  vars: {
    [buttonBgColor]: theme.colors.primary,
    [buttonTextColor]: 'white',
    [buttonBorderColor]: theme.colors.primary,
  },
});

export const subButtonLabel = style({
  color: `color-mix(in srgb, ${buttonTextColor} 50%, transparent)`,
});
