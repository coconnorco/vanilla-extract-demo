import React from 'react';
import { Link } from 'react-router-dom';
import { VanillaExtractScoping } from './vanilla-extract';
import { StyledComponentScoping } from './styled-component';
import * as styles from '../../../App.css';

export const Scoping: React.FC = () => {
  return (
    <div className={`${styles.examplesPage} ${styles.responsiveExamplesPage}`}>
      <header className={styles.examplesHeader}>
        <Link to="/" className={styles.backLink}>
          ← Back to Home
        </Link>
        <h1
          className={`${styles.examplesHeaderTitle} ${styles.responsiveHeaderTitle}`}
        >
          Scoping
        </h1>
        <p className={styles.examplesHeaderSubtitle}>
          Targeting specific elements with CSS selectors
        </p>
      </header>
      <main
        className={`${styles.examplesMain} ${styles.responsiveExamplesMain}`}
      >
        <section className={styles.demoSection}>
          <VanillaExtractScoping />
        </section>
        <section className={styles.demoSection}>
          <StyledComponentScoping />
        </section>
      </main>
      <footer className={styles.examplesFooter}>
        <Link to="/" className={styles.homeLink}>
          Return to Home
        </Link>
      </footer>
    </div>
  );
};
