import { ReactNode } from 'react'

import { Sidenav } from './sidenav'

interface AccountLayoutProps {
  children: ReactNode
}

export const AccountLayout = ({ children }: AccountLayoutProps) => {
  return (
    <section className="container-xl overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-6 md:pt-10 pb-6 md:pb-14">
        <div className="hidden md:flex md:col-span-4 lg:col-span-3 w-full">
          <Sidenav />
        </div>
        <div className="md:col-span-8 lg:col-span-9 grow overflow-y-auto">{children}</div>
      </div>
    </section>
  )
}
