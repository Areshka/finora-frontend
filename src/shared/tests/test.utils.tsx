import { QueryClient } from '@tanstack/query-core'
import { QueryClientProvider } from '@tanstack/react-query'
import { RenderOptions, render } from '@testing-library/react'
import { type JSX, ReactElement, Suspense } from 'react'
import { IntlProvider } from 'react-intl'

import { Toaster } from '@/shared/components/ui/toaster'

interface AllTheProvidersProps {
  children: React.ReactElement
}

const queryClient = new QueryClient()

const AllTheProviders = ({ children }: AllTheProvidersProps) => {
  return (
    <IntlProvider locale="en">
      <QueryClientProvider client={queryClient}>
        {children}
        <Toaster />
      </QueryClientProvider>
    </IntlProvider>
  )
}

export const renderTestComponent = (ui: ReactElement, options?: RenderOptions) => {
  return render(<AllTheProviders>{ui}</AllTheProviders>, options)
}

export const suspenseRender = (children: JSX.Element) => {
  return render(<Suspense>{children}</Suspense>)
}
