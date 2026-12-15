import { Skeleton } from '@/shared/components/ui/skeleton'

/** The page while the server reads the categories. */
export const CategoriesLoading = () => (
  <section
    className="container-md flex flex-col gap-6 py-6 md:py-10"
    aria-busy="true"
    data-testid="categories-loading"
  >
    <Skeleton className="h-9 w-40" />
    <Skeleton className="h-28" />
    <ul className="flex flex-col divide-y overflow-hidden rounded-theme-lg border bg-card">
      {Array.from({ length: 6 }, (_, index) => (
        <li key={index} className="flex flex-row items-center justify-between gap-3 py-2 ps-4 pe-2">
          <div className="flex flex-1 flex-row items-center gap-3">
            <Skeleton className="h-9 w-9 shrink-0 rounded-full" />
            <Skeleton className="h-5 w-1/3" />
          </div>
          <Skeleton className="h-10 w-10" />
        </li>
      ))}
    </ul>
  </section>
)
