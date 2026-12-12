import { describe, expect, test } from 'vitest'

import { isOfType } from './is-of-type'

describe('isOfType', () => {
  test('null', () => {
    expect(isOfType.null(null)).toBe(true)
    expect(isOfType.null(undefined)).toBe(false)
    expect(isOfType.null(1)).toBe(false)
  })

  test('isUndefined', () => {
    expect(isOfType.isUndefined(undefined)).toBe(true)
    expect(isOfType.isUndefined(null)).toBe(false)
    expect(isOfType.isUndefined(1)).toBe(false)
  })

  test('nil', () => {
    expect(isOfType.nil(null)).toBe(true)
    expect(isOfType.nil(undefined)).toBe(true)
    expect(isOfType.nil(1)).toBe(false)
  })

  test('string', () => {
    expect(isOfType.string('')).toBe(true)
    expect(isOfType.string(1)).toBe(false)
    expect(isOfType.string(null)).toBe(false)
    expect(isOfType.string(undefined)).toBe(false)
  })

  test('number', () => {
    expect(isOfType.number(1)).toBe(true)
    expect(isOfType.number(NaN)).toBe(false)
    expect(isOfType.number(Infinity)).toBe(false)
    expect(isOfType.number(null)).toBe(false)
    expect(isOfType.number(undefined)).toBe(false)
  })

  test('boolean', () => {
    expect(isOfType.boolean(true)).toBe(true)
    expect(isOfType.boolean(false)).toBe(true)
    expect(isOfType.boolean(1)).toBe(false)
    expect(isOfType.boolean(null)).toBe(false)
    expect(isOfType.boolean(undefined)).toBe(false)
  })

  test('array', () => {
    expect(isOfType.array([])).toBe(true)
    expect(isOfType.array([1, 2, 3])).toBe(true)
    expect(isOfType.array(null)).toBe(false)
    expect(isOfType.array(undefined)).toBe(false)
  })

  test('object', () => {
    expect(isOfType.object({})).toBe(true)
    expect(isOfType.object({ a: 1 })).toBe(true)
    expect(isOfType.object(null)).toBe(false)
    expect(isOfType.object(undefined)).toBe(false)
  })

  test('type', () => {
    expect(isOfType.type(new Map(), Map)).toBe(true)
    expect(isOfType.type(new Map(), Set)).toBe(false)
    expect(isOfType.type(null, String)).toBe(false)
    expect(isOfType.type(undefined, String)).toBe(false)
  })

  test('set', () => {
    expect(isOfType.set(new Set())).toBe(true)
    expect(isOfType.set(null)).toBe(false)
    expect(isOfType.set(undefined)).toBe(false)
  })

  test('map', () => {
    expect(isOfType.map(new Map())).toBe(true)
    expect(isOfType.map(null)).toBe(false)
    expect(isOfType.map(undefined)).toBe(false)
  })

  test('date', () => {
    expect(isOfType.date(new Date())).toBe(true)
    expect(isOfType.date(null)).toBe(false)
    expect(isOfType.date(undefined)).toBe(false)
  })

  test('function', () => {
    expect(isOfType.function(() => {})).toBe(true)
    expect(isOfType.function(null)).toBe(false)
    expect(isOfType.function(undefined)).toBe(false)
  })

  test('promise', () => {
    expect(isOfType.promise(Promise.resolve())).toBe(true)
    expect(isOfType.promise(null)).toBe(false)
    expect(isOfType.promise(undefined)).toBe(false)
  })
})
