import { describe, expect, it } from 'vitest'

import { getObjectProperty } from './get-object-property'

describe('getObjectProperty', () => {
  it('should return property from object', () => {
    const obj = {
      foo: {
        bar: 'baz',
      },
    }

    expect(getObjectProperty(obj, 'foo.bar')).toEqual('baz')
  })

  it('should return undefined if property does not exist', () => {
    const obj = {
      foo: {
        bar: 'baz',
      },
    }

    expect(getObjectProperty(obj, 'foo.baz')).toEqual(undefined)
  })

  it('should return undefined if selector is empty', () => {
    const obj = {
      foo: {
        bar: 'baz',
      },
    }

    expect(getObjectProperty(obj, '')).toEqual(undefined)
  })
})
