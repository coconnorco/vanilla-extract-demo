import { style } from '@vanilla-extract/css';
import { theme } from '../../../../themes/theme.css';

export const table = style({
  width: '100%',
  borderCollapse: 'collapse',
  border: `1px solid ${theme.colors.border}`,
  borderRadius: theme.borderRadius.md,
  overflow: 'hidden',
  backgroundColor: theme.colors.background,
});

export const tableHeader = style({
  backgroundColor: theme.colors.surface,
  borderBottom: `1px solid ${theme.colors.border}`,
});

export const tableHeaderCell = style({
  padding: theme.spacing.md,
  textAlign: 'left',
  fontWeight: theme.typography.fontWeight.semibold,
  color: theme.colors.text,
  fontSize: theme.typography.fontSize.sm,
});

export const tableRow = style({
  borderBottom: `1px solid ${theme.colors.border}`,

  ':last-child': {
    borderBottom: 'none',
  },

  ':hover': {
    backgroundColor: theme.colors.surface,
  },
});

export const tableCell = style({
  padding: theme.spacing.md,
  fontSize: theme.typography.fontSize.sm,
  color: theme.colors.text,
  borderRight: `1px solid ${theme.colors.border}`,

  ':last-child': {
    borderRight: 'none',
  },
});
