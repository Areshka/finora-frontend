import { defineMessage } from '@formatjs/intl'
import { getServerSession } from 'next-auth'

import { authConfig } from '@/auth'

import { getCategories } from '@/entities/category'
import { getImports } from '@/entities/import'
import { getUser } from '@/entities/user'

import { MyAccount } from '@/views/account/my-account'

import { createPageMetadata } from '@/shared/services/intl/page-metadata'

export const generateMetadata = createPageMetadata({
  url: '/account/my-account',
  title: defineMessage({ id: 'meta.account.title', defaultMessage: 'My profile' }),
  description: defineMessage({
    id: 'meta.account.description',
    defaultMessage: 'Your name, phone, password and account.',
  }),
})

// The profile changes with every action, so the page is read anew on each visit
export const dynamic = 'force-dynamic'

const Page = async () => {
  const session = await getServerSession(authConfig)
  const accessToken = session?.accessToken ?? ''
  const [user, categories, imports] = await Promise.all([
    getUser(accessToken),
    getCategories(accessToken),
    getImports(accessToken),
  ])

  return (
    <MyAccount
      user={user}
      stats={{
        categories: categories.length,
        imports: imports.length,
        importedOperations: imports.reduce((sum, { operations }) => sum + operations, 0),
      }}
    />
  )
}

export default Page
