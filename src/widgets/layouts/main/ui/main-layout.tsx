import { ReactNode } from 'react'

import { Footer } from './footer'
import { Header } from './header'

interface MainLayoutProps {
  children: ReactNode
  isShowFooter?: boolean
}

export const MainLayout = ({ children, isShowFooter = true }: MainLayoutProps) => {
  return (
    <>
      <Header />

      <main className="flex flex-col flex-1">{children}</main>

      {isShowFooter ? <Footer /> : null}
    </>
  )
}
