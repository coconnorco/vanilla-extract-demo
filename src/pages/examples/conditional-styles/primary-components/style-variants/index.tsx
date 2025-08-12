import React from 'react';
import * as styles from './index.css';

export const PrimaryButtonStyleVariants: React.FC = () => {
  return <button className={styles.buttonVariants.primary}>Primary</button>;
};

export const DefaultButtonStyleVariants: React.FC = () => {
  return <button className={styles.buttonVariants.default}>Default</button>;
};

export const ButtonStyleVariants: React.FC<{
  variant: 'primary' | 'default';
}> = ({ variant }) => {
  return <button className={styles.buttonVariants[variant]}>Click me</button>;
};
