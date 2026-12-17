import { render, screen } from '@testing-library/react'
import { IntlProvider } from 'react-intl'
import { describe, expect, it, vi } from 'vitest'

import en from '@/application/locales/en/en.json'

import { SwitchLanguage } from './switch-language'

vi.mock('next/navigation', () => ({ usePathname: () => '/en' }))
vi.mock('@/shared/services/intl/use-page-locale', () => ({ usePageLocale: () => 'en' }))

describe('SwitchLanguage', () => {
  it('names its button for screen readers', () => {
    render(
      <IntlProvider locale="en" messages={en}>
        <SwitchLanguage />
      </IntlProvider>,
    )

    expect(screen.getByRole('combobox', { name: 'Language' }).textContent).toContain('English')
  })
})
