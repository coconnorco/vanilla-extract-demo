import { ReactNode, CSSProperties } from 'react';
import * as styles from './index.css';

interface TextProps {
  children: ReactNode;
  variant?:
    | 'default'
    | 'secondary'
    | 'h1'
    | 'h2'
    | 'h3'
    | 'h4'
    | 'h4Error'
    | 'body'
    | 'bodySmall'
    | 'caption'
    | 'small'
    | 'listItem'
    | 'strong'
    | 'emphasis'
    | 'success'
    | 'error'
    | 'warning'
    | 'link'
    | 'code';
  as?: 'p' | 'span' | 'div' | 'h1' | 'h2' | 'h3' | 'h4' | 'code';
  style?: CSSProperties;
}

export const Text = ({
  children,
  variant = 'default',
  as: Component = 'p',
  style,
}: TextProps) => {
  return (
    <Component
      className={`${styles.text} ${styles.textVariants[variant]}`}
      style={style}
    >
      {children}
    </Component>
  );
};
