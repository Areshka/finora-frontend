import { authConfig } from '@/auth'
import { getUserData } from '@/entities/user'
import { setAuthorization } from '@/shared/services/api'
import { Metadata } from 'next'
import { getServerSession } from 'next-auth'

import { MyAccount } from '@/views/account/my-account'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Contact Details | Profile',
  description: 'Manage your contact information including email, phone number, and company details',
}

const Page = async () => {
  const session = await getServerSession(authConfig)
  const { data } = await getUserData({
    headers: setAuthorization(session?.accessToken ?? ''),
  })

  return <MyAccount user={data} accessToken={session?.accessToken ?? ''} />
}

export default Page
