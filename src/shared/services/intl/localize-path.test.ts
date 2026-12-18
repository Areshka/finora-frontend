import { describe, expect, it } from 'vitest'

import { delocalizePath, localizePath } from './localize-path'

describe('localizePath', () => {
  it('leaves the default language without a prefix', () => {
    expect(localizePath('/sign-in', 'uk')).toBe('/sign-in')
  })

  it('adds the prefix of another language once', () => {
    expect(localizePath('/', 'en')).toBe('/en')
    expect(localizePath('/sign-in', 'en')).toBe('/en/sign-in')
    expect(localizePath('/en/sign-in', 'en')).toBe('/en/sign-in')
  })

  it('leaves other addresses alone', () => {
    for (const path of ['https://example.com', '//example.com', '#top', '?page=2']) {
      expect(localizePath(path, 'en')).toBe(path)
    }
  })
})

describe('delocalizePath', () => {
  it('removes the language, and only a whole segment of it', () => {
    expect(delocalizePath('/en')).toBe('/')
    expect(delocalizePath('/uk/sign-in')).toBe('/sign-in')
    expect(delocalizePath('/entries')).toBe('/entries')
  })
})
