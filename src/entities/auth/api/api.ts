import { ApiError, client, type ApiType } from '@/shared/services/api'

import { users } from './mock-data'
import { generateTokens } from './mock-jwt'

type SignInEndpoint = ApiType<'/api/v1/auth/sign-in', 'post'>
type SignUpEndpoint = ApiType<'/api/v1/auth/sign-up', 'post'>
type VerifyEmailEndpoint = ApiType<'/api/v1/auth/verify-email', 'post'>

export interface LoginApi {
  body: NonNullable<SignInEndpoint['Body']>
}
export interface CreateAccountApi {
  body: NonNullable<SignUpEndpoint['Body']>
}
export interface VerifyEmailApi {
  headers: Record<string, string | undefined>
  body: NonNullable<VerifyEmailEndpoint['Body']>
}
export interface ResendVerificationCodeApi {
  headers: Record<string, string | undefined>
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

// The client middleware throws `ApiError` for every failed response
const requireData = <TData>(data: TData | undefined): TData => {
  if (!data) throw new Error('The API returned an empty response')

  return data
}

export const login = async ({ body }: LoginApi) => {
  const { data } = await client.POST('/api/v1/auth/sign-in', { body })

  return requireData(data)
}

export const createAccount = async ({ body }: CreateAccountApi) => {
  const { data } = await client.POST('/api/v1/auth/sign-up', { body })

  return requireData(data)
}

export const verifyEmail = async ({ body, headers }: VerifyEmailApi) => {
  const { data } = await client.POST('/api/v1/auth/verify-email', { body, headers })

  return requireData(data)
}

export const resendVerificationCode = async ({ headers }: ResendVerificationCodeApi) => {
  await client.POST('/api/v1/auth/resend-verification-code', { headers })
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
