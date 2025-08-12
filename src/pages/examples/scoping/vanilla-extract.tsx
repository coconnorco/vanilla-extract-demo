import React from 'react';
import * as styles from './vanilla-extract.css';
import { Table } from './table';
import { Card, CardBody, CardHeader } from '../../../components/Card';

export const VanillaExtractScoping: React.FC = () => {
  return (
    <Card>
      <CardHeader>Vanilla Extract Scoping Example</CardHeader>
      <CardBody>
        <div>
          <p>
            Vanilla Extract requires that all styles are scoped to a single
            element which target the `&` character.
          </p>

          <Table
            className={styles.table}
            data={[
              {
                name: 'John Doe',
                age: 30,
                email: 'john.doe@example.com',
              },
              {
                name: 'Jane Smith',
                age: 25,
                email: 'jane.smith@example.com',
              },
            ]}
          />
        </div>
      </CardBody>
    </Card>
  );
};
