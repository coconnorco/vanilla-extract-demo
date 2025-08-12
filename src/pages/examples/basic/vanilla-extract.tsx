import React from 'react';
import * as styles from './vanilla-extract.css';
import { Card, CardBody, CardHeader } from '../../../components/Card';

export const VanillaExtractTest: React.FC = () => {
  return (
    <Card>
      <CardHeader>Vanilla Extract Button Example</CardHeader>
      <CardBody>
        <button className={styles.button}>Click Me</button>
      </CardBody>
    </Card>
  );
};
