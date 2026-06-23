import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import StyledComponentsRegistry from '@/presentation/providers/StyledComponentsRegistry'
import ThemeProvider from '@/presentation/providers/ThemeProvider'
import QueryProvider from '@/presentation/providers/QueryProvider'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Next.js Clean Architecture',
  description: 'Next.js with TypeScript, Styled Components, Zustand, TanStack Query',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <StyledComponentsRegistry>
          <ThemeProvider>
            <QueryProvider>
              {children}
            </QueryProvider>
          </ThemeProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  )
}
