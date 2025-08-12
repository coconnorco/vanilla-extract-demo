import { globalStyle, style } from '@vanilla-extract/css';
import { theme } from '../../../themes/theme.css';

export const table = style({});

/**
 * IMPORTANT these styles applies to matching element on the page
 */
globalStyle(`${table} td`, {
  backgroundColor: `${theme.colors.success}`,
});
