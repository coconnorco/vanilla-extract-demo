import React from 'react';
import { assignInlineVars } from '@vanilla-extract/dynamic';
import * as styles from './index.css';
import { theme } from '../../../../../themes/theme.css';

export const PrimaryButtonDynamicVariables: React.FC = () => {
  return (
    <button
      className={styles.dynamicButton}
      style={assignInlineVars({
        [styles.buttonColor]: 'white',
        [styles.buttonBgColor]: theme.colors.primary,
      })}
    >
      Primary
    </button>
  );
};

export const DefaultButtonDynamicVariables: React.FC = () => {
  return (
    <button
      className={styles.dynamicButton}
      style={assignInlineVars({
        [styles.buttonColor]: theme.colors.text,
        [styles.buttonBgColor]: theme.colors.background,
      })}
    >
      Default
    </button>
  );
};

export const ButtonDynamicVariables: React.FC<{
  variant: 'primary' | 'default';
}> = ({ variant }) => {
  return (
    <button
      className={styles.dynamicButton}
      style={assignInlineVars({
        [styles.buttonColor]:
          variant === 'primary' ? 'white' : theme.colors.text,
        [styles.buttonBgColor]:
          variant === 'primary'
            ? theme.colors.primary
            : theme.colors.background,
      })}
    >
      Click me
    </button>
  );
};
