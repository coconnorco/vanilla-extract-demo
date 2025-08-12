import React from 'react';
import clsx from 'clsx';
import * as styles from './index.css';

export const PrimaryButtonCssVariables: React.FC = () => {
  return (
    <button className={clsx(styles.button, styles.primaryButton)}>
      Click me
    </button>
  );
};

export const ButtonCssVariables: React.FC<{
  variant: 'primary' | 'default';
}> = ({ variant }) => {
  return (
    <button
      className={clsx(styles.button, {
        [styles.primaryButton]: variant === 'primary',
      })}
    >
      Click me <span className={styles.subButtonLabel}>Sub Button Label</span>
    </button>
  );
};
