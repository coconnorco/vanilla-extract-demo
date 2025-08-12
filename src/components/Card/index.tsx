import { ReactNode } from 'react';
import * as styles from './index.css';

export const Card = ({ children }: { children: ReactNode }) => {
  return <div className={styles.card}>{children}</div>;
};

export const CardHeader = ({ children }: { children: ReactNode }) => {
  return <h2 className={styles.cardHeader}>{children}</h2>;
};

export const CardBody = ({
  children,
  flexDirection = 'row',
}: {
  children: ReactNode;
  flexDirection?: 'row' | 'column';
}) => {
  return <div className={styles.cardBody[flexDirection]}>{children}</div>;
};
