import { ApiError } from '@/shared/services/api'

export const mockUser = {
  id: '1',
  email: 'user1@example.com',
  firstName: null,
  lastName: null,
  phoneNumber: '+1234567890',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  avatar: null,
  type: 'user' as const,
}

export interface GetUserApi {
  headers: { Authorization?: string }
  response: {
    data: {
      id: string
      email: string
      firstName: string | null
      lastName: string | null
      phoneNumber: string | null
      createdAt: unknown
      updatedAt: unknown
      avatar: string | null
      type: 'user' | 'vendor'
    }
  }
}
export type UserModel = GetUserApi['response']['data']

export interface UpdateUserApi {
  headers: { Authorization?: string }
  body: {
    firstName?: string | null
    lastName?: string | null
    phoneNumber?: string
    avatar?: string | null
  }
  response: {
    data: UserModel
  }
}

export interface ChangePasswordApi {
  headers: { Authorization?: string }
  body: {
    currentPassword: string
    newPassword: string
    confirmPassword: string
  }
  response: {
    success: boolean
    timestamp: string
  }
}

export interface DeleteAccountApi {
  headers: { Authorization?: string }
  response: {
    success: boolean
    timestamp: string
  }
}

export const getUserData = async (params: Pick<GetUserApi, 'headers'>) => {
  const token = params.headers?.Authorization?.replace('Bearer ', '')

  if (!token) {
    throw new ApiError({ error: 'No token provided' })
  }

  return new Promise<GetUserApi['response']>((resolve) => {
    setTimeout(() => {
      resolve({ data: mockUser })
    }, 2000)
  })
}

export const updateUser = async (params: Pick<UpdateUserApi, 'headers' | 'body'>) => {
  const token = params.headers?.Authorization?.replace('Bearer ', '')

  if (!token) {
    throw new ApiError({ error: 'No token provided' })
  }

  return new Promise<UpdateUserApi['response']>((resolve) => {
    setTimeout(() => {
      resolve({ data: { ...mockUser, ...params.body } })
    }, 2000)
  })
}

export const changePassword = async (params: Pick<ChangePasswordApi, 'headers' | 'body'>) => {
  const token = params.headers?.Authorization?.replace('Bearer ', '')

  if (!token) {
    throw new ApiError({ error: 'No token provided' })
  }

  return new Promise<ChangePasswordApi['response']>((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        timestamp: new Date().toISOString(),
      })
    }, 2000)
  })
}

export const deleteAccount = async (params: Pick<DeleteAccountApi, 'headers'>) => {
  const token = params.headers?.Authorization?.replace('Bearer ', '')

  if (!token) {
    throw new ApiError({ error: 'No token provided' })
  }

  return new Promise<DeleteAccountApi['response']>((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        timestamp: new Date().toISOString(),
      })
    }, 2000)
  })
}
