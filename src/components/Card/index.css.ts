import { style, styleVariants } from '@vanilla-extract/css';

export const card = style({
  padding: '2rem',
  backgroundColor: 'rgba(127, 115, 105, 0.23)',
  borderRadius: '8px',
});

export const cardHeader = style({
  marginBottom: '1rem',
  color: '#1e293b',
});

export const cardBody = styleVariants({
  column: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  row: {
    display: 'flex',
    flexDirection: 'row',
    gap: '1rem',
  },
});
