import { ReactNode } from 'react'

import { AuthAside } from './auth-aside'
import { AuthBrand } from './auth-brand'

export const AuthLayout = ({ children }: { children: ReactNode }) => {
  return (
    <section className="grid flex-1 lg:grid-cols-2">
      <AuthAside />

      <main className="flex min-w-0 flex-col items-center px-4 py-8 sm:px-8">
        <AuthBrand className="text-primary lg:hidden" />

        <div className="my-auto w-full max-w-[480px] py-8">{children}</div>
      </main>
    </section>
  )
}
