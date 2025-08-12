import { style, globalStyle } from '@vanilla-extract/css';

// Global styles
globalStyle('*', {
  margin: 0,
  padding: 0,
  boxSizing: 'border-box',
});

globalStyle('body', {
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  lineHeight: 1.6,
});

// Base App styles
export const app = style({
  minHeight: '100vh',
  background: 'linear-gradient(135deg,rgb(18, 55, 68) 0%,rgb(32, 74, 97) 100%)',
});

// Home Page Styles
export const homePage = style({
  minHeight: '100vh',
  padding: '2rem',
  color: 'white',
});

export const homeHeader = style({
  textAlign: 'center',
  marginBottom: '3rem',
});

export const homeHeaderTitle = style({
  fontSize: '2.5rem',
  marginBottom: '0.5rem',
  fontWeight: '700',
});

export const homeHeaderSubtitle = style({
  fontSize: '1.2rem',
  opacity: 0.9,
});

export const homeMain = style({
  maxWidth: '1200px',
  margin: '0 auto',
});

export const navigationCards = style({
  display: 'flex',
  justifyContent: 'center',
  marginBottom: '4rem',
  gap: '2rem',
  flexWrap: 'wrap',
});

export const navCard = style({
  background: 'rgba(255, 255, 255, 0.1)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  borderRadius: '16px',
  padding: '2rem',
  textDecoration: 'none',
  color: 'white',
  transition: 'all 0.3s ease',
  maxWidth: '400px',
  textAlign: 'center',
  flex: '1 1 300px',

  ':hover': {
    background: 'rgba(255, 255, 255, 0.2)',
    transform: 'translateY(-4px)',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
  },
});

export const navCardTitle = style({
  fontSize: '1.5rem',
  marginBottom: '1rem',
  fontWeight: '600',
});

export const navCardDescription = style({
  marginBottom: '1.5rem',
  opacity: 0.9,
});

export const cardFeatures = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
  fontSize: '0.9rem',
  opacity: 0.8,
});

export const infoSection = style({
  marginTop: '4rem',
});

export const infoSectionTitle = style({
  textAlign: 'center',
  fontSize: '2rem',
  marginBottom: '2rem',
  fontWeight: '600',
});

export const infoGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
  gap: '2rem',
});

export const infoCard = style({
  background: 'rgba(255, 255, 255, 0.1)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  borderRadius: '12px',
  padding: '2rem',
});

export const infoCardTitle = style({
  fontSize: '1.3rem',
  marginBottom: '1rem',
  fontWeight: '600',
});

export const infoCardList = style({
  listStyle: 'none',
  padding: 0,
});

export const infoCardItem = style({
  padding: '0.5rem 0',
  borderBottom: '1px solid rgba(255, 255, 255, 0.1)',

  ':last-child': {
    borderBottom: 'none',
  },
});

// Examples Page Styles
export const examplesPage = style({
  minHeight: '100vh',
  padding: '2rem',
});

export const examplesHeader = style({
  textAlign: 'center',
  marginBottom: '3rem',
  color: 'white',
});

export const backLink = style({
  display: 'inline-block',
  color: 'white',
  textDecoration: 'none',
  marginBottom: '1rem',
  padding: '0.5rem 1rem',
  background: 'rgba(255, 255, 255, 0.1)',
  borderRadius: '8px',
  transition: 'background 0.3s ease',

  ':hover': {
    background: 'rgba(255, 255, 255, 0.2)',
  },
});

export const examplesHeaderTitle = style({
  fontSize: '2.5rem',
  marginBottom: '0.5rem',
  fontWeight: '700',
});

export const examplesHeaderSubtitle = style({
  fontSize: '1.2rem',
  opacity: 0.9,
});

export const examplesMain = style({
  maxWidth: '1200px',
  margin: '0 auto',
  display: 'flex',
  flexDirection: 'column',
  gap: '2rem',
});

export const demoSection = style({
  background: 'white',
  borderRadius: '12px',
  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
  overflow: 'hidden',
});

export const examplesFooter = style({
  textAlign: 'center',
  marginTop: '3rem',
  color: 'white',
  opacity: 0.8,
});

export const homeLink = style({
  display: 'inline-block',
  color: 'white',
  textDecoration: 'none',
  marginTop: '1rem',
  padding: '0.75rem 1.5rem',
  background: 'rgba(255, 255, 255, 0.1)',
  borderRadius: '8px',
  transition: 'background 0.3s ease',

  ':hover': {
    background: 'rgba(255, 255, 255, 0.2)',
  },
});

// Responsive Design
export const responsiveHomePage = style({
  '@media': {
    '(max-width: 768px)': {
      padding: '1rem',
    },
  },
});

export const responsiveExamplesPage = style({
  '@media': {
    '(max-width: 768px)': {
      padding: '1rem',
    },
  },
});

export const responsiveHeaderTitle = style({
  '@media': {
    '(max-width: 768px)': {
      fontSize: '2rem',
    },
  },
});

export const responsiveExamplesMain = style({
  '@media': {
    '(max-width: 768px)': {
      gap: '1.5rem',
    },
  },
});

export const responsiveInfoGrid = style({
  '@media': {
    '(max-width: 768px)': {
      gridTemplateColumns: '1fr',
    },
  },
});

export const responsiveNavCard = style({
  '@media': {
    '(max-width: 768px)': {
      padding: '1.5rem',
    },
  },
});
