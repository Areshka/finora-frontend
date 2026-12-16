import { ReactNode } from 'react'

interface AccountLayoutProps {
  children: ReactNode
}

export const AccountLayout = ({ children }: AccountLayoutProps) => {
  return (
    <section className="container-xl overflow-hidden">
      <div className="mx-auto w-full max-w-4xl pt-6 md:pt-10 pb-6 md:pb-14">{children}</div>
    </section>
  )
}
