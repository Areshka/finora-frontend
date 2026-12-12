import { ReactNode } from 'react'

import { Logo } from '@/shared/components/common/logo'

export const AuthLayout = ({ children }: { children: ReactNode }) => {
  return (
    <section className="flex flex-col h-full flex-1 overflow-x-hidden py-10">
      <div className="container-xl flex flex-col justify-start items-center gap-8">
        <Logo />

        <div className="w-full max-w-[600px] bg-card rounded-2xl shadow-lg p-5 sm:p-10">
          {children}
        </div>
      </div>
    </section>
  )
}
