import React from 'react';
import { ManuallyComposed } from './primary-components/manually-composed';
import { ButtonStyleVariants } from './primary-components/style-variants';
import { ButtonRecipes } from './primary-components/recipes';
import { ButtonDynamicVariables } from './primary-components/dynamic-variables';
import { ButtonCssVariables } from './primary-components/css-variables';
import { Card, CardBody, CardHeader } from '../../../components/Card';
import { Text } from '../../../components/Text';

export const VanillaExtractConditionalStyles: React.FC = () => {
  return (
    <Card>
      <CardHeader>Vanilla Extract Conditional Styles Examples</CardHeader>
      <CardBody flexDirection="column">
        <p>
          Five different techniques for applying conditional styles in
          vanilla-extract
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <Text variant="secondary" style={{ marginBottom: '0.5rem' }}>
              1. Manual Composition (clsx)
            </Text>
            <div style={{ display: 'flex', flexDirection: 'row', gap: '1rem' }}>
              <ManuallyComposed variant="default" />
              <ManuallyComposed variant="primary" />
            </div>
          </div>

          <div>
            <Text variant="secondary" style={{ marginBottom: '0.5rem' }}>
              2. CSS Variables
            </Text>
            <div style={{ display: 'flex', flexDirection: 'row', gap: '1rem' }}>
              <ButtonCssVariables variant="default" />
              <ButtonCssVariables variant="primary" />
            </div>
          </div>

          <div>
            <Text variant="secondary" style={{ marginBottom: '0.5rem' }}>
              3. Style Variants
            </Text>
            <div style={{ display: 'flex', flexDirection: 'row', gap: '1rem' }}>
              <ButtonStyleVariants variant="default" />
              <ButtonStyleVariants variant="primary" />
            </div>
          </div>

          <div>
            <Text variant="secondary" style={{ marginBottom: '0.5rem' }}>
              4. Recipes
            </Text>
            <div style={{ display: 'flex', flexDirection: 'row', gap: '1rem' }}>
              <ButtonRecipes variant="default" />
              <ButtonRecipes variant="primary" />
            </div>
          </div>

          <div>
            <Text variant="secondary" style={{ marginBottom: '0.5rem' }}>
              5. Dynamic Variables
            </Text>
            <div style={{ display: 'flex', flexDirection: 'row', gap: '1rem' }}>
              <ButtonDynamicVariables variant="default" />
              <ButtonDynamicVariables variant="primary" />
            </div>
          </div>
        </div>
      </CardBody>
    </Card>
  );
};
