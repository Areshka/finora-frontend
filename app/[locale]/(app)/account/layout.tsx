import { ReactNode } from 'react'

import { AccountLayout } from '@/widgets/layouts/account'
import { MainLayout } from '@/widgets/layouts/main'

interface Props {
  children: ReactNode
}

const layout = ({ children }: Props) => {
  return (
    <MainLayout isShowFooter={false}>
      <AccountLayout>{children}</AccountLayout>
    </MainLayout>
  )
}

export default layout
