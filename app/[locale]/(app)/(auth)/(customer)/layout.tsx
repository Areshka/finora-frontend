import { ReactNode } from 'react'

import { AuthLayout } from '@/widgets/layouts/auth'

const Layout = ({ children }: { children: ReactNode }) => {
  return <AuthLayout>{children}</AuthLayout>
}

export default Layout
