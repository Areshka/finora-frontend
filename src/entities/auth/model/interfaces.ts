export interface AccessTokenData {
  id: string
  email: string
  confirmed: boolean
  type: 'user' | 'vendor' | 'admin'
  exp: number
}

export interface UpdateAuthSession {
  accessToken?: string
  refreshToken?: string
}
