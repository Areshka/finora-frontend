import { describe, expect, it } from 'vitest'

import { isEmptyValue } from './is-empty-value'

describe('isEmptyValue', () => {
  it('should return true for undefined', () => {
    expect(isEmptyValue(undefined)).toBe(true)
  })

  it('should return true for null', () => {
    expect(isEmptyValue(null)).toBe(true)
  })

  it('should return true for empty objects', () => {
    expect(isEmptyValue({})).toBe(true)
  })

  it('should return true for empty strings', () => {
    expect(isEmptyValue('')).toBe(true)
  })

  it('should return true for strings with only whitespace', () => {
    expect(isEmptyValue('   ')).toBe(true)
  })

  it('should return false for non-empty strings', () => {
    expect(isEmptyValue('hello')).toBe(false)
  })

  it('should return false for non-empty objects', () => {
    expect(isEmptyValue({ foo: 'bar' })).toBe(false)
  })

  it('should return false for numbers', () => {
    expect(isEmptyValue(42)).toBe(false)
  })

  it('should return false for booleans', () => {
    expect(isEmptyValue(true)).toBe(false)
  })
})
