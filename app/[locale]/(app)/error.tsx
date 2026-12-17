'use client'

import { ErrorScreen, ErrorScreenProps } from '@/widgets/error-screen'

const ErrorPage = (props: ErrorScreenProps) => {
  // Stands in for the layouts below, so it brings its own `main`
  return (
    <main className="flex flex-1 flex-col">
      <ErrorScreen {...props} />
    </main>
  )
}

export default ErrorPage
