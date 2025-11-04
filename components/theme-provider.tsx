'use client'

import * as React from 'react'
import {
  ThemeProvider as NextThemesProvider,
  type ThemeProviderProps,
} from 'next-themes'

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      {...props}
      attribute="class"          // applique le thème sur la classe HTML → évite FOUC
      defaultTheme="system"      // bascule automatiquement selon le thème OS
      enableSystem={true}
      disableTransitionOnChange  // supprime le "flash" de transition au changement
    >
      <div className="min-h-screen w-full overflow-x-hidden">{children}</div>
    </NextThemesProvider>
  )
}
