import React from 'react';
import * as styles from './index.css';

export const PrimaryButtonRecipes: React.FC = () => {
  return (
    <button className={styles.buttonRecipe({ variant: 'primary' })}>
      Primary
    </button>
  );
};

export const DefaultButtonRecipes: React.FC = () => {
  return (
    <button className={styles.buttonRecipe({ variant: 'default' })}>
      Default
    </button>
  );
};

export const ButtonRecipes: React.FC<{ variant: 'primary' | 'default' }> = ({
  variant,
}) => {
  return (
    <button className={styles.buttonRecipe({ variant: variant })}>
      Click me
    </button>
  );
};
