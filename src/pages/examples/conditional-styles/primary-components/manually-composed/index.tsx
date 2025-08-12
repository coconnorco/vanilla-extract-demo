import React from 'react';
import clsx from 'clsx';
import * as styles from './index.css';

export const PrimaryButtonManuallyComposed: React.FC = () => {
  return (
    <button
      className={clsx(styles.button, styles.primaryButton)}
      /** OR className={styles.primaryButtonComposed} for non manually composition */
    >
      Primary
    </button>
  );
};

export const DefaultButtonManuallyComposed: React.FC = () => {
  return <button className={styles.button}>Default</button>;
};

export const ManuallyComposed: React.FC<{ variant: 'primary' | 'default' }> = ({
  variant,
}) => {
  return (
    <button
      className={clsx(styles.button, {
        [styles.primaryButton]: variant === 'primary',
      })}
    >
      Click me
    </button>
  );
};
