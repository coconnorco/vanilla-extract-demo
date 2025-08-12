import 'styled-components';
import { StyledTheme } from './themes/styled-theme';
// and extend them!
declare module 'styled-components' {
  export interface DefaultTheme {
    borderRadius: StyledTheme['borderRadius'];
    colors: StyledTheme['colors'];
    spacing: StyledTheme['spacing'];
    typography: StyledTheme['typography'];
  }
}
