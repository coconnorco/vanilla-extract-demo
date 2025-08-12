import { style, createVar } from '@vanilla-extract/css';
import { theme } from '../../../../../themes/theme.css';

export const buttonColor = createVar();
export const buttonBgColor = createVar();

export const dynamicButton = style({
  padding: `${theme.spacing.sm} ${theme.spacing.md}`,
  fontSize: theme.typography.fontSize.md,
  fontWeight: theme.typography.fontWeight.medium,
  borderRadius: theme.borderRadius.md,
  border: `1px solid ${theme.colors.border}`,
  backgroundColor: buttonBgColor,
  color: buttonColor,
  borderColor: buttonBgColor,
  cursor: 'pointer',
});
