'use client'

import { ThemeProvider as StyledThemeProvider } from 'styled-components'
import { defaultTheme } from '../styles/themes/defaultTheme'

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <StyledThemeProvider theme={defaultTheme}>
      {children}
    </StyledThemeProvider>
  )
}
