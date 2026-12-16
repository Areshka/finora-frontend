import { describe, expect, it } from 'vitest'

import { kyivToday, operationsPath, parseOperationsSearchParams } from './operations-query'

const category = '3f2b8c1e-9a4d-4e6f-b1c2-7d5a0e9f4b36'

describe('the address of the operations', () => {
  it('keeps right conditions through a round trip', () => {
    const filters = { category, from: '10', to: '20.5', search: 'taxi 50% & co' }
    const url = new URL(operationsPath('2026-11', 2, filters), 'http://localhost')

    expect(parseOperationsSearchParams(Object.fromEntries(url.searchParams))).toEqual({
      month: '2026-11',
      page: 2,
      filters,
    })
  })

  it('leaves out what the API would refuse', () => {
    const { filters, page } = parseOperationsSearchParams({
      page: '0',
      category: '11111111-1111-1111-1111-111111111111',
      from: 'ten',
      to: '-5',
      search: `a\0b${'x'.repeat(200)}`,
    })

    expect(page).toBe(1)
    expect(filters).toEqual({ category: '', from: '', to: '', search: `ab${'x'.repeat(98)}` })
  })

  it('leaves out both bounds given in the wrong order', () => {
    const { filters } = parseOperationsSearchParams({ from: '10', to: '9' })

    expect(filters).toMatchObject({ from: '', to: '' })
  })

  it('tells today in Kyiv, not where the server runs', () => {
    expect(kyivToday(new Date('2026-11-30T22:30:00Z'))).toBe('2026-12-01')
    expect(kyivToday(new Date('2026-06-30T20:59:00Z'))).toBe('2026-06-30')
  })
})
