'use server'

import jwt from 'jsonwebtoken'

import { AccessTokenData } from '../model/interfaces'

const JWT_SECRET = 'test'
const TOKEN_EXPIRY = '1h'

export const generateTokens = async (payload: Omit<AccessTokenData, 'exp'>) => {
  const accessToken = jwt.sign(payload, JWT_SECRET, { expiresIn: TOKEN_EXPIRY })
  const refreshToken = jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' })

  return { accessToken, refreshToken }
}

export const verifyToken = async (token: string) => {
  return jwt.verify(token, JWT_SECRET) as AccessTokenData
}
