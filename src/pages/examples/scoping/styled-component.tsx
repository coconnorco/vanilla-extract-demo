import React from 'react';
import styled from 'styled-components';
import { Table } from './table';
import { Card, CardBody, CardHeader } from '../../../components/Card';

export const TableContainer = styled(Table)`
  td {
    background-color: ${props => props.theme.colors.success};
  }
`;

export const StyledComponentScoping: React.FC = () => {
  return (
    <Card>
      <CardHeader>Styled Components Scoping Example</CardHeader>
      <CardBody>
        <TableContainer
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
      </CardBody>
    </Card>
  );
};
