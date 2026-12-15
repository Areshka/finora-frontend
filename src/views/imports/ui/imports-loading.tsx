import { Skeleton } from '@/shared/components/ui/skeleton'

/** The page while the server reads the imports. */
export const ImportsLoading = () => (
  <section
    className="container-md flex flex-col gap-6 py-6 md:py-10"
    aria-busy="true"
    data-testid="imports-loading"
  >
    <Skeleton className="h-9 w-40" />
    <ul className="flex flex-col divide-y overflow-hidden rounded-theme-lg border bg-card">
      {Array.from({ length: 4 }, (_, index) => (
        <li key={index} className="flex flex-row items-center justify-between gap-3 p-4">
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="h-5 w-1/2" />
            <Skeleton className="h-4 w-1/3" />
          </div>
          <Skeleton className="h-11 w-20" />
        </li>
      ))}
    </ul>
  </section>
)
