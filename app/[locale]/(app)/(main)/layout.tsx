import { NuqsAdapter } from 'nuqs/adapters/next/app'
import { ReactNode } from 'react'

import { MainLayout } from '@/widgets/layouts/main'

interface Props {
  children: ReactNode
}

const layout = ({ children }: Props) => {
  return (
    <NuqsAdapter>
      <MainLayout>{children}</MainLayout>
    </NuqsAdapter>
  )
}

export default layout
