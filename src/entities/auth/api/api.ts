import { client, type ApiType } from '@/shared/services/api'

type SignInEndpoint = ApiType<'/api/v1/auth/sign-in', 'post'>
type SignUpEndpoint = ApiType<'/api/v1/auth/sign-up', 'post'>
type GoogleSignUpEndpoint = ApiType<'/api/v1/auth/google/sign-up', 'post'>
type VerifyEmailEndpoint = ApiType<'/api/v1/auth/verify-email', 'post'>
type ForgotPasswordEndpoint = ApiType<'/api/v1/auth/forgot-password', 'post'>
type VerifyResetCodeEndpoint = ApiType<'/api/v1/auth/forgot-password/verify', 'post'>
type ResetPasswordEndpoint = ApiType<'/api/v1/auth/reset-password', 'post'>

export interface LoginApi {
  body: NonNullable<SignInEndpoint['Body']>
}
export interface CreateAccountApi {
  body: NonNullable<SignUpEndpoint['Body']>
}
export interface CreateGoogleAccountApi {
  body: NonNullable<GoogleSignUpEndpoint['Body']>
}
export interface VerifyEmailApi {
  headers: Record<string, string | undefined>
  body: NonNullable<VerifyEmailEndpoint['Body']>
}
export interface ResendVerificationCodeApi {
  headers: Record<string, string | undefined>
}
export interface ForgotPasswordApi {
  body: NonNullable<ForgotPasswordEndpoint['Body']>
}
export interface VerifyResetCodeApi {
  body: NonNullable<VerifyResetCodeEndpoint['Body']>
}
export interface ResetPasswordApi {
  body: NonNullable<ResetPasswordEndpoint['Body']>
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

export const createGoogleAccount = async ({ body }: CreateGoogleAccountApi) => {
  const { data } = await client.POST('/api/v1/auth/google/sign-up', { body })

  return requireData(data)
}

export const verifyEmail = async ({ body, headers }: VerifyEmailApi) => {
  const { data } = await client.POST('/api/v1/auth/verify-email', { body, headers })

  return requireData(data)
}

export const resendVerificationCode = async ({ headers }: ResendVerificationCodeApi) => {
  await client.POST('/api/v1/auth/resend-verification-code', { headers })
}

/** Answers the same whether or not the email has an account. */
export const forgotPassword = async ({ body }: ForgotPasswordApi) => {
  await client.POST('/api/v1/auth/forgot-password', { body })
}

export const resetPasswordVerify = async ({ body }: VerifyResetCodeApi) => {
  const { data } = await client.POST('/api/v1/auth/forgot-password/verify', { body })

  return requireData(data)
}

export const resetPassword = async ({ body }: ResetPasswordApi) => {
  await client.POST('/api/v1/auth/reset-password', { body })
}
