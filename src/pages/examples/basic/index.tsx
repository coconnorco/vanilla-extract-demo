import React from 'react';
import { Link } from 'react-router-dom';
import { VanillaExtractTest } from './vanilla-extract';
import { StyledComponentTest } from './styled-component';
import * as styles from '../../../App.css';

export const Basic: React.FC = () => {
  return (
    <div className={`${styles.examplesPage} ${styles.responsiveExamplesPage}`}>
      <header className={styles.examplesHeader}>
        <Link to="/" className={styles.backLink}>
          ← Back to Home
        </Link>
        <h1
          className={`${styles.examplesHeaderTitle} ${styles.responsiveHeaderTitle}`}
        >
          Basic Usage
        </h1>
        <p className={styles.examplesHeaderSubtitle}>
          Comparing Vanilla Extract and Styled Components side by side
        </p>
      </header>
      <main
        className={`${styles.examplesMain} ${styles.responsiveExamplesMain}`}
      >
        <section className={styles.demoSection}>
          <VanillaExtractTest />
        </section>
        <section className={styles.demoSection}>
          <StyledComponentTest />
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
