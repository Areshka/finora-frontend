import { Skeleton } from '@/shared/components/ui/skeleton'

/** The page while the server reads the categories. */
export const CategoriesLoading = () => (
  <section
    className="container-md flex flex-col gap-6 py-6 md:py-10"
    aria-busy="true"
    data-testid="categories-loading"
  >
    <Skeleton className="h-11 w-40" />
    <ul className="grid grid-cols-4 gap-3 rounded-theme-lg border bg-card p-3 sm:grid-cols-5 md:grid-cols-6">
      {Array.from({ length: 12 }, (_, index) => (
        <li key={index} className="flex flex-col items-center gap-2 py-2">
          <Skeleton className="h-16 w-16 rounded-full" />
          <Skeleton className="h-4 w-full" />
        </li>
      ))}
    </ul>
  </section>
)
