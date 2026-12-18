import { describe, expect, it } from 'vitest'

import { languageAlternates, localizedPath } from './localized-url'

describe('localizedPath', () => {
  it('leaves the default language without a prefix', () => {
    expect(localizedPath('/', 'uk')).toBe('/')
    expect(localizedPath('/terms-and-conditions', 'uk')).toBe('/terms-and-conditions')
  })

  it('prefixes another language', () => {
    expect(localizedPath('/', 'en')).toBe('/en')
    expect(localizedPath('/terms-and-conditions', 'en')).toBe('/en/terms-and-conditions')
  })
})

describe('languageAlternates', () => {
  it('names every language and the default one once per address', () => {
    expect(languageAlternates('/', 'https://finora.test')).toEqual({
      uk: 'https://finora.test/',
      en: 'https://finora.test/en',
      'x-default': 'https://finora.test/',
    })
  })
})
