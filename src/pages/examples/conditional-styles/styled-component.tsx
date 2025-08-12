import React from 'react';
import styled from 'styled-components';
import { Card, CardBody, CardHeader } from '../../../components/Card';

// Button styles
const Button = styled.button<{ variant: 'default' | 'primary' }>`
  padding: ${props => props.theme.spacing.sm} ${props => props.theme.spacing.md};
  font-size: ${props => props.theme.typography.fontSize.md};
  font-weight: ${props => props.theme.typography.fontWeight.medium};
  border-radius: ${props => props.theme.borderRadius.md};
  border: 1px solid ${props => props.theme.colors.border};
  background-color: ${props =>
    props.variant === 'primary'
      ? props.theme.colors.primary
      : props.theme.colors.background};
  color: ${props =>
    props.variant === 'primary' ? 'white' : props.theme.colors.text};
  cursor: pointer;
`;

export const StyledComponentConditionalStyles: React.FC = () => {
  return (
    <Card>
      <CardHeader>Styled Components Conditional Styles Example</CardHeader>
      <CardBody>
        <Button variant="default">Default</Button>
        <Button variant="primary">Primary</Button>
      </CardBody>
    </Card>
  );
};
