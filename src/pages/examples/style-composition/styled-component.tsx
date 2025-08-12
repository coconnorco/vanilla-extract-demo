import React from 'react';
import styled from 'styled-components';
import { Card, CardBody, CardHeader } from '../../../components/Card';

// Button styles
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

const PrimaryButton = styled(Button)`
  background-color: ${props => props.theme.colors.primary};
  color: white;
  border-color: ${props => props.theme.colors.primary};
`;

export const StyledComponentStyleComposition: React.FC = () => {
  return (
    <Card>
      <CardHeader>Styled Components Style Composition Example</CardHeader>
      <CardBody>
        <Button>Default</Button>
        <PrimaryButton>Primary</PrimaryButton>
      </CardBody>
    </Card>
  );
};
