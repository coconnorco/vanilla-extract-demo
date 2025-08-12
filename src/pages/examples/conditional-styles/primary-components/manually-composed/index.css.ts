import { style } from '@vanilla-extract/css';
import { theme } from '../../../../../themes/theme.css';

/**
 * NOTE: Ensure that your overriding styles are defined after the base styles
 * i.e cascading order
 */

export const primaryButton = style({
  backgroundColor: theme.colors.primary,
  color: 'white',
  borderColor: theme.colors.primary,
});

export const button = style({
  padding: `${theme.spacing.sm} ${theme.spacing.md}`,
  fontSize: theme.typography.fontSize.md,
  fontWeight: theme.typography.fontWeight.medium,
  borderRadius: theme.borderRadius.md,
  border: `1px solid ${theme.colors.border}`,
  backgroundColor: theme.colors.background,
  color: theme.colors.text,
  cursor: 'pointer',
});

export const primaryButtonComposed = style([
  button,
  {
    backgroundColor: theme.colors.primary,
    color: 'white',
    borderColor: theme.colors.primary,
  },
]);
