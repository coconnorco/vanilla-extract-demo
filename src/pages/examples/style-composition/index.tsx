import React from 'react';
import { Link } from 'react-router-dom';
import { VanillaExtractStyleComposition } from './vanilla-extract';
import { StyledComponentStyleComposition } from './styled-component';
import * as styles from '../../../App.css';

export const StyleComposition: React.FC = () => {
  return (
    <div className={`${styles.examplesPage} ${styles.responsiveExamplesPage}`}>
      <header className={styles.examplesHeader}>
        <Link to="/" className={styles.backLink}>
          ← Back to Home
        </Link>
        <h1
          className={`${styles.examplesHeaderTitle} ${styles.responsiveHeaderTitle}`}
        >
          Style Composition
        </h1>
        <p className={styles.examplesHeaderSubtitle}>
          Compose and combine styles
        </p>
      </header>
      <main
        className={`${styles.examplesMain} ${styles.responsiveExamplesMain}`}
      >
        <section className={styles.demoSection}>
          <VanillaExtractStyleComposition />
        </section>
        <section className={styles.demoSection}>
          <StyledComponentStyleComposition />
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
