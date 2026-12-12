const STORAGE_KEY = 'auth_users'

const defaultUsers = [
  {
    id: '1',
    email: 'user1@example.com',
    password: 'Password1',
    confirmed: true,
    type: 'user' as const,
  },
  {
    id: '2',
    email: 'user2@example.com',
    password: 'Password1',
    confirmed: false,
    type: 'user' as const,
  },
]

const createUsersProxy = () => {
  const initialUsers =
    typeof window !== 'undefined'
      ? (JSON.parse(
          localStorage.getItem(STORAGE_KEY) ?? JSON.stringify(defaultUsers),
        ) as typeof defaultUsers)
      : defaultUsers

  return new Proxy(initialUsers, {
    set: (target, property: string | symbol, value: unknown): boolean => {
      const isResult = Reflect.set(target, property, value)

      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(target))
      }

      return isResult
    },
  })
}

export const users = createUsersProxy()
