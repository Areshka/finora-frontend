import { jwtDecode } from 'jwt-decode'
import { AccessTokenData } from '../model/interfaces'

export const isExpiredToken = (expirationTimestamp: number) => {
  const currentTimestamp = Math.floor(Date.now() / 1000)

  return expirationTimestamp < currentTimestamp
}

export const decodeToken = (token: string): AccessTokenData | null => {
  try {
    return jwtDecode<AccessTokenData>(token)
  } catch (_err) {
    return null
  }
}
