import { Skeleton } from '@/shared/components/ui/skeleton'

/** The page while the server reads the first month. */
export const OperationsLoading = () => (
  <section
    className="container-xl flex flex-col gap-6 py-6 md:py-10"
    aria-busy="true"
    data-testid="operations-loading"
  >
    <Skeleton className="h-8 w-40" />
    <Skeleton className="h-10 w-72 max-w-full" />
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <Skeleton className="h-20" />
      <Skeleton className="h-20" />
    </div>
    <div className="flex flex-col gap-2">
      {Array.from({ length: 5 }, (_, index) => (
        <Skeleton key={index} className="h-20" />
      ))}
    </div>
  </section>
)
