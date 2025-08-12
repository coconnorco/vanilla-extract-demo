import React from 'react';
import styled from 'styled-components';
import { Card, CardBody, CardHeader } from '../../../components/Card';

const Button = styled.button`
  padding: ${props => props.theme.spacing.sm} ${props => props.theme.spacing.md};
  font-size: ${props => props.theme.typography.fontSize.md};
  font-weight: ${props => props.theme.typography.fontWeight.medium};
  border-radius: ${props => props.theme.borderRadius.md};
  border: 1px solid ${props => props.theme.colors.border};
  background-color: ${props => props.theme.colors.background};
  color: ${props => props.theme.colors.text};
  cursor: pointer;
`;

export const StyledComponentTest: React.FC = () => {
  return (
    <Card>
      <CardHeader>Styled Components Button Example</CardHeader>
      <CardBody>
        <Button>Click Me</Button>
      </CardBody>
    </Card>
  );
};
