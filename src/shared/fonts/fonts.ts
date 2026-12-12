import { Inter, Roboto } from 'next/font/google'

export const headingFont = Roboto({
  variable: '--font-family-heading',
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700'],
})

export const bodyFont = Inter({
  variable: '--font-family-body',
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700'],
})
