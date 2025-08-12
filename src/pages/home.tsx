import React from 'react';
import { Link } from 'react-router-dom';
import * as styles from '../App.css';

export const Home: React.FC = () => {
  return (
    <div className={`${styles.homePage} ${styles.responsiveHomePage}`}>
      <header className={styles.homeHeader}>
        <h1
          className={`${styles.homeHeaderTitle} ${styles.responsiveHeaderTitle}`}
        >
          Intro to Vanilla Extract
        </h1>
        <p className={styles.homeHeaderSubtitle}>
          Coding examples for vanilla extract
        </p>
      </header>
      <main className={styles.homeMain}>
        <div className={styles.navigationCards}>
          <Link
            to="/examples/basic"
            className={`${styles.navCard} ${styles.responsiveNavCard}`}
          >
            <h2 className={styles.navCardTitle}>Basic Usage</h2>
            <p className={styles.navCardDescription}>
              Simple button component using both styling frameworks
            </p>
          </Link>
          <Link
            to="/examples/scoping"
            className={`${styles.navCard} ${styles.responsiveNavCard}`}
          >
            <h2 className={styles.navCardTitle}>Scoping</h2>
            <p className={styles.navCardDescription}>
              Targeting specific elements with CSS selectors
            </p>
          </Link>
          <Link
            to="/examples/style-composition"
            className={`${styles.navCard} ${styles.responsiveNavCard}`}
          >
            <h2 className={styles.navCardTitle}>Style Composition</h2>
            <p className={styles.navCardDescription}>
              Compose and combine styles
            </p>
          </Link>
          <Link
            to="/examples/conditional-styles"
            className={`${styles.navCard} ${styles.responsiveNavCard}`}
          >
            <h2 className={styles.navCardTitle}>Conditional Styles</h2>
            <p className={styles.navCardDescription}>
              Different approaches to conditional styling in vanilla-extract
            </p>
          </Link>
        </div>
      </main>
    </div>
  );
};
