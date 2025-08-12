import React from 'react';
import { Link } from 'react-router-dom';
import { VanillaExtractConditionalStyles } from './vanilla-extract';
import { StyledComponentConditionalStyles } from './styled-component';
import { Text } from '../../../components/Text';
import * as styles from '../../../App.css';

export const ConditionalStyles: React.FC = () => {
  return (
    <div className={`${styles.examplesPage} ${styles.responsiveExamplesPage}`}>
      <header className={styles.examplesHeader}>
        <Link to="/" className={styles.backLink}>
          ← Back to Home
        </Link>
        <h1
          className={`${styles.examplesHeaderTitle} ${styles.responsiveHeaderTitle}`}
        >
          Conditional Styles Examples
        </h1>
        <p className={styles.examplesHeaderSubtitle}>
          Different approaches to conditional styling in vanilla-extract
        </p>
      </header>

      <main
        className={`${styles.examplesMain} ${styles.responsiveExamplesMain}`}
      >
        {/* Overview Section */}
        <section
          className="overview-section"
          style={{
            marginBottom: '3rem',
            padding: '2rem',
            backgroundColor: '#f8fafc',
            borderRadius: '12px',
            border: '1px solid #e2e8f0',
          }}
        >
          <Text variant="h2" as="h2" style={{ marginBottom: '1.5rem' }}>
            Vanilla Extract Conditional Styling Approaches
          </Text>

          <div style={{ display: 'grid', gap: '1.5rem' }}>
            {/* Manual Composition */}
            <div
              style={{
                padding: '1.5rem',
                backgroundColor: 'white',
                borderRadius: '8px',
                border: '1px solid #e2e8f0',
              }}
            >
              <Text variant="h3" as="h3" style={{ marginBottom: '0.5rem' }}>
                style() + clsx
              </Text>
              <Text variant="bodySmall" style={{ marginBottom: '1rem' }}>
                Want full control and manual composition
              </Text>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '1rem',
                }}
              >
                <div>
                  <Text variant="h4" as="h4" style={{ marginBottom: '0.5rem' }}>
                    Pros
                  </Text>
                  <ul
                    style={{
                      fontSize: '0.85rem',
                      color: '#475569',
                      margin: 0,
                      paddingLeft: '1rem',
                    }}
                  >
                    <li>Simple and explicit</li>
                    <li>Familiar API</li>
                    <li>Full control over composition</li>
                    <li>Easy to understand</li>
                  </ul>
                </div>
                <div>
                  <Text
                    variant="h4Error"
                    as="h4"
                    style={{ marginBottom: '0.5rem' }}
                  >
                    Cons
                  </Text>
                  <ul
                    style={{
                      fontSize: '0.85rem',
                      color: '#475569',
                      margin: 0,
                      paddingLeft: '1rem',
                    }}
                  >
                    <li>No type safety</li>
                    <li>Manual class management</li>
                    <li>Can become verbose</li>
                    <li>Error-prone</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* CSS Variables */}
            <div
              style={{
                padding: '1.5rem',
                backgroundColor: 'white',
                borderRadius: '8px',
                border: '1px solid #e2e8f0',
              }}
            >
              <Text variant="h3" as="h3" style={{ marginBottom: '0.5rem' }}>
                CSS Variables (createVar)
              </Text>
              <Text variant="bodySmall" style={{ marginBottom: '1rem' }}>
                Want build-time CSS variables with composition
              </Text>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '1rem',
                }}
              >
                <div>
                  <Text variant="h4" as="h4" style={{ marginBottom: '0.5rem' }}>
                    Pros
                  </Text>
                  <ul
                    style={{
                      fontSize: '0.85rem',
                      color: '#475569',
                      margin: 0,
                      paddingLeft: '1rem',
                    }}
                  >
                    <li>Build-time CSS variables</li>
                    <li>Type-safe variable creation</li>
                    <li>Good for theming</li>
                    <li>Composable with clsx</li>
                  </ul>
                </div>
                <div>
                  <Text
                    variant="h4Error"
                    as="h4"
                    style={{ marginBottom: '0.5rem' }}
                  >
                    Cons
                  </Text>
                  <ul
                    style={{
                      fontSize: '0.85rem',
                      color: '#475569',
                      margin: 0,
                      paddingLeft: '1rem',
                    }}
                  >
                    <li>Still requires manual composition</li>
                    <li>Limited to build-time values</li>
                    <li>Not truly dynamic</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Style Variants */}
            <div
              style={{
                padding: '1.5rem',
                backgroundColor: 'white',
                borderRadius: '8px',
                border: '1px solid #e2e8f0',
              }}
            >
              <Text variant="h3" as="h3" style={{ marginBottom: '0.5rem' }}>
                styleVariants()
              </Text>
              <Text variant="bodySmall" style={{ marginBottom: '1rem' }}>
                Have a single variant axis (e.g. just variant)
              </Text>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '1rem',
                }}
              >
                <div>
                  <Text variant="h4" as="h4" style={{ marginBottom: '0.5rem' }}>
                    Pros
                  </Text>
                  <ul
                    style={{
                      fontSize: '0.85rem',
                      color: '#475569',
                      margin: 0,
                      paddingLeft: '1rem',
                    }}
                  >
                    <li>Type-safe variants</li>
                    <li>Simple API</li>
                    <li>Good for single axis</li>
                    <li>Clear intent</li>
                  </ul>
                </div>
                <div>
                  <Text
                    variant="h4Error"
                    as="h4"
                    style={{ marginBottom: '0.5rem' }}
                  >
                    Cons
                  </Text>
                  <ul
                    style={{
                      fontSize: '0.85rem',
                      color: '#475569',
                      margin: 0,
                      paddingLeft: '1rem',
                    }}
                  >
                    <li>Limited to single variant</li>
                    <li>Not suitable for complex cases</li>
                    <li>Can't combine multiple axes</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Recipes */}
            <div
              style={{
                padding: '1.5rem',
                backgroundColor: 'white',
                borderRadius: '8px',
                border: '1px solid #e2e8f0',
              }}
            >
              <Text variant="h3" as="h3" style={{ marginBottom: '0.5rem' }}>
                recipe()
              </Text>
              <Text variant="bodySmall" style={{ marginBottom: '1rem' }}>
                Need multiple variants (e.g. variant, size, tone)
              </Text>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '1rem',
                }}
              >
                <div>
                  <Text variant="h4" as="h4" style={{ marginBottom: '0.5rem' }}>
                    Pros
                  </Text>
                  <ul
                    style={{
                      fontSize: '0.85rem',
                      color: '#475569',
                      margin: 0,
                      paddingLeft: '1rem',
                    }}
                  >
                    <li>Multiple variant axes</li>
                    <li>Full type safety</li>
                    <li>Default variants</li>
                    <li>Composable</li>
                  </ul>
                </div>
                <div>
                  <Text
                    variant="h4Error"
                    as="h4"
                    style={{ marginBottom: '0.5rem' }}
                  >
                    Cons
                  </Text>
                  <ul
                    style={{
                      fontSize: '0.85rem',
                      color: '#475569',
                      margin: 0,
                      paddingLeft: '1rem',
                    }}
                  >
                    <li>Verbose for simple use cases</li>
                    <li>More complex API</li>
                    <li>Requires separate package</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Dynamic Variables */}
            <div
              style={{
                padding: '1.5rem',
                backgroundColor: 'white',
                borderRadius: '8px',
                border: '1px solid #e2e8f0',
              }}
            >
              <Text variant="h3" as="h3" style={{ marginBottom: '0.5rem' }}>
                assignInlineVars()
              </Text>
              <Text variant="bodySmall" style={{ marginBottom: '1rem' }}>
                Need runtime styling (e.g. theming with props, dynamic
                color/spacing)
              </Text>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '1rem',
                }}
              >
                <div>
                  <Text variant="h4" as="h4" style={{ marginBottom: '0.5rem' }}>
                    Pros
                  </Text>
                  <ul
                    style={{
                      fontSize: '0.85rem',
                      color: '#475569',
                      margin: 0,
                      paddingLeft: '1rem',
                    }}
                  >
                    <li>True runtime styling</li>
                    <li>Dynamic values</li>
                    <li>CSS custom properties</li>
                    <li>Flexible</li>
                  </ul>
                </div>
                <div>
                  <Text
                    variant="h4Error"
                    as="h4"
                    style={{ marginBottom: '0.5rem' }}
                  >
                    Cons
                  </Text>
                  <ul
                    style={{
                      fontSize: '0.85rem',
                      color: '#475569',
                      margin: 0,
                      paddingLeft: '1rem',
                    }}
                  >
                    <li>Practical use cases are low</li>
                    <li>Loses build-time benefits</li>
                    <li>More complex setup</li>
                    <li>Runtime overhead</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.demoSection}>
          <VanillaExtractConditionalStyles />
        </section>
        <section className={styles.demoSection}>
          <StyledComponentConditionalStyles />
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
