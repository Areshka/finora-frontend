import { fireEvent, render, screen } from '@testing-library/react'
import { IntlProvider } from 'react-intl'
import { describe, expect, it, vi } from 'vitest'

import uk from '@/application/locales/uk/uk.json'

import { PhoneInput } from './phone-input'

const renderInput = (value?: string) =>
  render(
    <IntlProvider locale="uk" messages={uk}>
      <PhoneInput value={value} onChange={() => {}} />
    </IntlProvider>,
  )

// jsdom has neither, and the searchable list needs both
vi.stubGlobal(
  'ResizeObserver',
  class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
)
Element.prototype.scrollIntoView = () => {}

describe('PhoneInput', () => {
  it('names the country button for screen readers', () => {
    renderInput('+380501234567')

    expect(screen.getByRole('button', { name: 'Код країни: Україна' })).toBeDefined()
  })

  it('names it when no country is chosen yet', () => {
    renderInput()

    expect(screen.getByRole('button', { name: /^Код країни: \S+/ })).toBeDefined()
  })

  it('brings in the flag of the chosen country', async () => {
    const { container } = renderInput('+380501234567')

    await vi.waitFor(() => expect(container.querySelector('svg title')?.textContent).toBe('UA'))
  })

  it('brings in the country list when the button is pressed, ready to search', async () => {
    renderInput()

    fireEvent.click(screen.getByRole('button'))

    const search = await screen.findByPlaceholderText(uk['phone.searchCountry'])
    await vi.waitFor(() => expect(document.activeElement).toBe(search))
  })
})
