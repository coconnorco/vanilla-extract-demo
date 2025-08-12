import React from 'react';
import * as styles from './vanilla-extract.css';
import { Card, CardBody, CardHeader } from '../../../components/Card';

export const VanillaExtractStyleComposition: React.FC = () => {
  return (
    <Card>
      <CardHeader>Vanilla Extract Style Composition Example</CardHeader>
      <CardBody>
        <button className={styles.button}>Default</button>
        <button className={styles.primaryButton}>Primary</button>
      </CardBody>
    </Card>
  );
};
