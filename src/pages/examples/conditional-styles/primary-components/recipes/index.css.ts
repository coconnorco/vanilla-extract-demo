import { style } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';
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

export const buttonRecipe = recipe({
  base: button,
  variants: {
    variant: {
      default: {
        backgroundColor: theme.colors.background,
        color: theme.colors.text,
        borderColor: theme.colors.border,
      },
      primary: {
        backgroundColor: theme.colors.primary,
        color: 'white',
        borderColor: theme.colors.primary,
      },
    },
    size: {
      sm: {
        padding: `${theme.spacing.sm} ${theme.spacing.md}`,
      },
      md: {
        padding: `${theme.spacing.md} ${theme.spacing.lg}`,
      },
    },
  },
  compoundVariants: [
    {
      variants: {
        variant: 'primary',
        size: 'sm',
      },
      style: {
        backgroundColor: 'red',
      },
    },
  ],
  defaultVariants: {
    variant: 'default',
  },
});
