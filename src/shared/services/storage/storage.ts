import type { CookieConfig } from './lib/cookie-utils'
import { parseValue, stringifyValue } from './lib/value-parser'
import { webStorageUtils } from './lib/web-storage-utils'
import { storageKeys } from './storage.keys'

type ItemName = (typeof storageKeys)[number]
export interface StorageConfig {
  type?: 'localStorage' | 'sessionStorage' | 'cookies'
  cookieConfig?: CookieConfig
}

export const getItem = async <T>(itemName: ItemName, config?: StorageConfig): Promise<T | null> => {
  const type = config?.type ?? 'localStorage'

  if (type === 'cookies') {
    const { cookieUtils } = await import('./lib/cookie-utils')
    const value = cookieUtils.get(itemName)
    return value ? parseValue<T>(value) : null
  }

  return webStorageUtils.get<T>(itemName, type)
}

export const setItem = async (
  itemName: ItemName,
  item: unknown,
  config?: StorageConfig,
): Promise<void> => {
  const type = config?.type ?? 'localStorage'

  if (type === 'cookies') {
    const { cookieUtils } = await import('./lib/cookie-utils')

    cookieUtils.set(itemName, stringifyValue(item), config?.cookieConfig)
    return
  }

  webStorageUtils.set(itemName, item, type)
}

export const removeItem = async (itemName: ItemName, config?: StorageConfig): Promise<void> => {
  const type = config?.type ?? 'localStorage'

  if (type === 'cookies') {
    const { cookieUtils } = await import('./lib/cookie-utils')

    cookieUtils.remove(itemName, config?.cookieConfig)
    return
  }

  webStorageUtils.remove(itemName, type)
}

const setSecureItem = async (itemName: ItemName, item: string, config?: StorageConfig) => {
  const type = config?.type ?? 'localStorage'

  if (type === 'cookies') {
    const { cookieUtils } = await import('./lib/cookie-utils')

    cookieUtils.set(itemName, stringifyValue(item), config?.cookieConfig)
    return
  }

  webStorageUtils.set(itemName, item, type)
}

const getSecureItem = async (itemName: ItemName, config?: StorageConfig) => {
  const type = config?.type ?? 'localStorage'

  if (type === 'cookies') {
    const { cookieUtils } = await import('./lib/cookie-utils')
    const value = cookieUtils.get(itemName)

    return value ? parseValue<string>(value) : null
  }

  return webStorageUtils.get<string>(itemName, type)
}

const removeSecureItem = async (itemName: ItemName, config?: StorageConfig) => {
  const type = config?.type ?? 'localStorage'

  if (type === 'cookies') {
    const { cookieUtils } = await import('./lib/cookie-utils')

    cookieUtils.remove(itemName, config?.cookieConfig)
    return
  }

  webStorageUtils.remove(itemName, type)
}

export const Storage = {
  getItem,
  setItem,
  removeItem,
  setSecureItem,
  getSecureItem,
  removeSecureItem,
}
