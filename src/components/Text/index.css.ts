import { style, styleVariants } from '@vanilla-extract/css';

export const text = style({
  margin: 0,
  padding: 0,
});

export const textVariants = styleVariants({
  // Basic variants
  default: {
    fontSize: '1rem',
    color: '#1e293b',
    lineHeight: '1.5',
  },
  secondary: {
    fontSize: '0.9rem',
    color: '#64748b',
    lineHeight: '1.4',
  },

  // Heading variants
  h1: {
    fontSize: '2rem',
    fontWeight: '700',
    color: '#1e293b',
    lineHeight: '1.2',
  },
  h2: {
    fontSize: '1.5rem',
    fontWeight: '600',
    color: '#1e293b',
    lineHeight: '1.3',
  },
  h3: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: '#3b82f6',
    lineHeight: '1.4',
  },
  h4: {
    fontSize: '1.1rem',
    fontWeight: '600',
    color: '#10b981',
    lineHeight: '1.4',
  },
  h4Error: {
    fontSize: '1.1rem',
    fontWeight: '600',
    color: '#ef4444',
    lineHeight: '1.4',
  },

  // Body text variants
  body: {
    fontSize: '1rem',
    color: '#475569',
    lineHeight: '1.6',
  },
  bodySmall: {
    fontSize: '0.9rem',
    color: '#64748b',
    lineHeight: '1.5',
  },

  // Caption and small text
  caption: {
    fontSize: '0.85rem',
    color: '#64748b',
    lineHeight: '1.4',
    fontStyle: 'italic',
  },
  small: {
    fontSize: '0.8rem',
    color: '#94a3b8',
    lineHeight: '1.3',
  },

  // List text
  listItem: {
    fontSize: '0.85rem',
    color: '#475569',
    lineHeight: '1.4',
  },

  // Emphasis variants
  strong: {
    fontSize: '1rem',
    fontWeight: '600',
    color: '#1e293b',
    lineHeight: '1.5',
  },
  emphasis: {
    fontSize: '1rem',
    color: '#3b82f6',
    fontWeight: '500',
    lineHeight: '1.5',
  },

  // Status variants
  success: {
    fontSize: '0.9rem',
    color: '#10b981',
    fontWeight: '500',
    lineHeight: '1.4',
  },
  error: {
    fontSize: '0.9rem',
    color: '#ef4444',
    fontWeight: '500',
    lineHeight: '1.4',
  },
  warning: {
    fontSize: '0.9rem',
    color: '#f59e0b',
    fontWeight: '500',
    lineHeight: '1.4',
  },

  // Interactive text
  link: {
    fontSize: '1rem',
    color: '#3b82f6',
    textDecoration: 'underline',
    cursor: 'pointer',
    lineHeight: '1.5',
    ':hover': {
      color: '#2563eb',
    },
  },

  // Code and monospace
  code: {
    fontSize: '0.9rem',
    fontFamily: 'monospace',
    backgroundColor: '#f1f5f9',
    padding: '0.125rem 0.25rem',
    borderRadius: '0.25rem',
    color: '#1e293b',
    lineHeight: '1.4',
  },
});
