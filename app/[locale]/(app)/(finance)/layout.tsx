import { NuqsAdapter } from 'nuqs/adapters/next/app'
import { ReactNode } from 'react'

import { MainLayout } from '@/widgets/layouts/main'

interface Props {
  children: ReactNode
}

// `NuqsAdapter` lets the page controls build their links from the address
const layout = ({ children }: Props) => (
  <NuqsAdapter>
    <MainLayout isShowFooter={false}>{children}</MainLayout>
  </NuqsAdapter>
)

export default layout
