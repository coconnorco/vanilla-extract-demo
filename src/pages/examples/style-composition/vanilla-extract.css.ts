import { style } from '@vanilla-extract/css';
import { theme } from '../../../themes/theme.css';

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

export const primaryButton = style([
  button,
  {
    backgroundColor: theme.colors.primary,
    color: 'white',
    borderColor: theme.colors.primary,
  },
  {
    borderRadius: 0,
  },
]);
