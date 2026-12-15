import { Skeleton } from '@/shared/components/ui/skeleton'

/** The page while the server reads the first month; it has the shape of the page itself. */
export const OperationsLoading = () => (
  <section
    className="container-md flex flex-col gap-6 py-6 md:py-10"
    aria-busy="true"
    data-testid="operations-loading"
  >
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <Skeleton className="h-9 w-40" />
      <Skeleton className="h-13 w-full sm:w-72" />
    </div>
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <Skeleton className="h-[78px]" />
      <Skeleton className="h-[78px]" />
    </div>
    <ul className="flex flex-col divide-y overflow-hidden rounded-theme-lg border bg-card">
      {Array.from({ length: 6 }, (_, index) => (
        <li key={index} className="flex flex-row items-start gap-3 p-4">
          <Skeleton className="h-10 w-10 shrink-0 rounded-full" />
          <div className="flex flex-1 flex-col gap-2">
            <div className="flex flex-row justify-between gap-6">
              <Skeleton className="h-5 w-1/2" />
              <Skeleton className="h-5 w-20" />
            </div>
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        </li>
      ))}
    </ul>
  </section>
)
