import { style, styleVariants } from '@vanilla-extract/css';
import { theme } from '../../../../../themes/theme.css';

export const button = style({
  padding: `${theme.spacing.sm} ${theme.spacing.md}`,
  fontSize: theme.typography.fontSize.md,
  fontWeight: theme.typography.fontWeight.medium,
  borderRadius: theme.borderRadius.md,
  borderWidth: '1px',
  borderStyle: 'solid',
  cursor: 'pointer',
});

export const buttonVariants = styleVariants({
  default: [
    button,
    {
      backgroundColor: theme.colors.background,
      color: theme.colors.text,
      borderColor: theme.colors.border,
    },
  ],
  primary: [
    button,
    {
      backgroundColor: theme.colors.primary,
      color: 'white',
      borderColor: theme.colors.primary,
    },
  ],
});
