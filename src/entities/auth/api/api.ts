import { ApiError } from '@/shared/services/api'

import { users } from './mock-data'
import { generateTokens, verifyToken } from './mock-jwt'

export interface LoginApi {
  body: { email: string; password: string }
  headers?: any
}
export interface CreateAccountApi {
  body: { email: string; password: string; phoneNumber: string; confirmPassword: string }
  headers?: any
}
export interface VerifyEmailApi {
  headers: { Authorization?: string }
  body: { code: string }
}
export interface ResendVerificationCodeApi {
  headers?: any
}
export interface ForgotPasswordApi {
  body: { email: string }
  headers?: any
}
export interface VerifyResetCodeApi {
  body: { email: string; code: string }
  headers?: any
}
export interface ResetPasswordApi {
  body: { email: string; newPassword: string; confirmPassword: string; token: string }
  headers?: any
}
export interface RefreshTokenApi {
  body: { refreshToken: string }
}

export const login = async (params: LoginApi) => {
  console.log('login:', params.body)

  const user = users.find(
    (u) => u.email === params.body.email.toLocaleLowerCase() && u.password === params.body.password,
  )

  if (!user) {
    throw new ApiError({ error: 'Invalid email or password' })
  }

  const tokens = await generateTokens(user)

  return Promise.resolve({
    accessToken: tokens.accessToken,
    refreshToken: tokens.refreshToken,
  })
}

export const createAccount = async (params: CreateAccountApi) => {
  console.log('createAccount:', params.body)

  const existingUser = users.find((u) => u.email === params.body.email.toLocaleLowerCase())

  if (existingUser) {
    throw new ApiError({ error: 'User already exists' })
  }

  const newUser = {
    id: String(users.length + 1),
    email: params.body.email,
    password: params.body.password,
    confirmed: false,
    type: 'user' as const,
  }

  users.push(newUser)
  const tokens = await generateTokens(newUser)

  return Promise.resolve({
    accessToken: tokens.accessToken,
    refreshToken: tokens.refreshToken,
  })
}

export const verifyEmail = async (params: VerifyEmailApi) => {
  console.log('verifyEmail:', params.body)

  const token = params.headers?.Authorization?.replace('Bearer ', '')

  if (!token) {
    throw new ApiError({ error: 'No token provided' })
  }

  if (params.body.code !== '123456') {
    throw new ApiError({ error: 'Invalid verification code' })
  }

  const decoded = await verifyToken(token)
  const userIndex = users.findIndex((u) => u.id === decoded.id)

  if (!users[userIndex]) {
    throw new ApiError({ error: 'User not found' })
  }

  users[userIndex] = { ...users[userIndex], confirmed: true }

  const tokens = await generateTokens(users[userIndex])

  return Promise.resolve({
    accessToken: tokens.accessToken,
    refreshToken: tokens.refreshToken,
  })
}

export const resendVerificationCode = (params: ResendVerificationCodeApi) => {
  console.log('resendVerificationCode:', params)

  return Promise.resolve()
}

export const forgotPassword = (params: ForgotPasswordApi) => {
  console.log('forgotPassword:', params.body)

  const user = users.find((u) => u.email === params.body.email.toLocaleLowerCase())

  if (!user) {
    throw new ApiError({ error: 'User not found' })
  }

  return Promise.resolve()
}

export const resetPasswordVerify = (params: VerifyResetCodeApi) => {
  console.log('resetPasswordVerify:', params.body)

  const user = users.find((u) => u.email === params.body.email.toLocaleLowerCase())

  if (!user) {
    throw new ApiError({ error: 'User not found' })
  }

  if (params.body.code !== '123456') {
    // Using the same verification code as in email verification
    throw new ApiError({ error: 'Invalid reset code' })
  }

  return Promise.resolve({
    token: 'RESET_PASSWORD_TOKEN',
  })
}

export const resetPassword = async (params: ResetPasswordApi) => {
  console.log('resetPassword:', params.body)

  const userIndex = users.findIndex((u) => u.email === params.body.email.toLocaleLowerCase())

  if (userIndex === -1) {
    throw new ApiError({ error: 'User not found' })
  }

  if (params.body.newPassword !== params.body.confirmPassword) {
    throw new ApiError({ error: 'Passwords do not match' })
  }

  if (params.body.token !== 'RESET_PASSWORD_TOKEN') {
    throw new ApiError({ error: 'Invalid token' })
  }

  // Update user's password
  users[userIndex] = {
    id: users[userIndex]?.id ?? '',
    email: users[userIndex]?.email ?? '',
    password: params.body.newPassword,
    confirmed: users[userIndex]?.confirmed ?? false,
    type: users[userIndex]?.type ?? 'user',
  }

  const tokens = await generateTokens(users[userIndex])

  return Promise.resolve({
    accessToken: tokens.accessToken,
    refreshToken: tokens.refreshToken,
  })
}

export const refreshToken = async (params: RefreshTokenApi) => {
  console.log('refreshToken:', params.body)

  const decoded = await verifyToken(params.body.refreshToken)
  const user = users.find((u) => u.id === decoded.id)

  if (!user) {
    throw new ApiError({ error: 'User not found' })
  }

  const tokens = await generateTokens(user)

  return Promise.resolve({
    accessToken: tokens.accessToken,
    refreshToken: tokens.refreshToken,
  })
}
