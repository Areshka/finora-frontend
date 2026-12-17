import { render, screen } from '@testing-library/react'
import { IntlProvider } from 'react-intl'
import { describe, expect, it, vi } from 'vitest'

import { AuthLayout } from './auth-layout'

vi.mock('next/navigation', () => ({ usePathname: () => '/', useParams: () => ({}) }))

describe('AuthLayout', () => {
  it('puts the page in the one main landmark, with the aside outside it', () => {
    render(
      <IntlProvider locale="en">
        <AuthLayout>
          <p>page</p>
        </AuthLayout>
      </IntlProvider>,
    )

    const main = screen.getByRole('main')
    expect(main.textContent).toContain('page')
    expect(main.contains(screen.getByRole('complementary'))).toBe(false)
  })
})
