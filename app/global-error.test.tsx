import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import uk from '@/application/locales/uk/uk.json'

import GlobalError from './global-error'

vi.mock('next/navigation', () => ({ usePathname: () => '/', useParams: () => ({}) }))
vi.mock('@/shared/fonts/fonts', () => ({
  bodyFont: { variable: '' },
  headingFont: { variable: '' },
}))
vi.mock('@/application/providers/theme-provider', () => ({
  // eslint-disable-next-line @typescript-eslint/naming-convention -- the name of the mocked component
  ThemeProvider: ({ children }: { children: React.ReactNode }) => children,
}))

describe('GlobalError', () => {
  it('speaks the language of the page once its texts have arrived', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})

    render(<GlobalError error={new Error('boom')} retry={() => {}} />)

    expect(await screen.findByRole('heading', { name: uk['error.title'] })).toBeDefined()
  })
})
