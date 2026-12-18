import { describe, expect, it, vi } from 'vitest'

import { toRequestBody } from './form'

// The form calls the API, whose client reads the environment as soon as it is imported
vi.mock('@/shared/env', () => ({ env: {} }))

const values = {
  type: 'income' as const,
  date: '2026-11-27',
  amount: '10,5',
  categoryId: 'category',
  description: ' salary ',
  isRefund: false,
  incomeMonth: '2026-12',
}

describe('the body of an operation', () => {
  it('moves an income and gives it no category', () => {
    expect(toRequestBody(values)).toMatchObject({
      amount: '10.5',
      categoryId: null,
      description: 'salary',
      incomeMonth: '2026-12',
      isRefund: false,
    })
  })

  it('keeps the category of a refund and does not move it', () => {
    expect(toRequestBody({ ...values, isRefund: true })).toMatchObject({
      categoryId: 'category',
      incomeMonth: null,
      isRefund: true,
    })
  })

  it('drops the mark and the month of what became an expense', () => {
    expect(toRequestBody({ ...values, type: 'expense', isRefund: true })).toMatchObject({
      categoryId: 'category',
      incomeMonth: null,
      isRefund: false,
    })
  })

  it('sends a long description left as it was untouched', () => {
    const description = ` ${'x'.repeat(600)} `

    expect(toRequestBody({ ...values, description }, description).description).toBe(description)
  })
})
