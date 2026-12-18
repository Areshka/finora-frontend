import { render, screen } from '@testing-library/react'
import { useSession } from 'next-auth/react'
import { IntlProvider } from 'react-intl'
import { describe, expect, it, vi } from 'vitest'

import { DesktopNavigation } from './desktop-navigation'
import { MobileNavigation } from './mobile-navigation'

vi.mock('next-auth/react', () => ({ useSession: vi.fn() }))
vi.mock('next/navigation', () => ({ usePathname: () => '/', useParams: () => ({}) }))

const renderBoth = (status: 'authenticated' | 'unauthenticated' | 'loading') => {
  vi.mocked(useSession).mockReturnValue({ status } as ReturnType<typeof useSession>)

  return render(
    <IntlProvider locale="en">
      <DesktopNavigation />
      <MobileNavigation onClose={() => undefined} />
    </IntlProvider>,
  )
}

describe('header navigation', () => {
  it.each(['unauthenticated', 'loading'] as const)(
    'has only the guide, no private pages, while %s (HOME-8, GUIDE-1)',
    (status) => {
      renderBoth(status)

      const links = screen.getAllByRole('link')

      // One in the bar and one in the menu
      expect(links).toHaveLength(2)
      links.forEach((link) => expect(link.getAttribute('href')).toBe('/guide'))
    },
  )

  it('has every page for a signed-in person, in the bar and in the menu (HOME-9)', () => {
    renderBoth('authenticated')

    expect(screen.getAllByRole('link')).toHaveLength(12)
  })
})
