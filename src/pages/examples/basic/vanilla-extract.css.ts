import { style } from '@vanilla-extract/css';
import { theme } from '../../../themes/theme.css';

/**
 * - Styles must be defined in a separate file from the tsx file
 * - Styles will be served as a css file (default build behavior) vs style tag for
 * styled-components (VE will use style tag for local development)
 */
export const button = style({
  padding: `${theme.spacing.sm} ${theme.spacing.md}`,
  fontSize: theme.typography.fontSize.md,
  fontWeight: theme.typography.fontWeight.medium,
  borderRadius: theme.borderRadius.md,
  border: `1px solid ${theme.colors.border}`,
  backgroundColor: theme.colors.background,
  color: theme.colors.text,
  cursor: 'pointer',

  selectors: {
    '&::after': {
      backgroundColor: theme.colors.primary,
    },
  },
});
