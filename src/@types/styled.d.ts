import 'styled-components';
import type { AppTheme } from '@/styles/theme';

declare module 'styled-components' {
  // O tema do projeto define o tipo de `theme` em todo styled-component
  // eslint-disable-next-line @typescript-eslint/no-empty-interface
  export interface DefaultTheme extends AppTheme {}
}
