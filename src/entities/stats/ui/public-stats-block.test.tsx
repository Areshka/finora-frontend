import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { IntlProvider } from 'react-intl'

import { PublicStatsBlock } from './public-stats-block'

const stats = { recorded: 1234, imported: 1200, readAt: '2026-12-16T12:32:00.000Z' }

describe('PublicStatsBlock', () => {
  it('shows both totals and the Kyiv time they were read at', () => {
    render(
      <IntlProvider locale="en">
        <PublicStatsBlock stats={stats} locale="en" />
      </IntlProvider>,
    )

    expect(screen.getByTestId('stats-recorded').textContent).toBe('1,234')
    expect(screen.getByTestId('stats-imported').textContent).toBe('1,200')
    expect(screen.getByText(/2:32/)).toBeTruthy()
  })

  it('shows nothing without totals', () => {
    const { container } = render(<PublicStatsBlock stats={null} locale="en" />)

    expect(container.innerHTML).toBe('')
  })
})
