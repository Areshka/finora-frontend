import { Skeleton } from '@/shared/components/ui/skeleton'

/** The page of one category while the server reads it. */
export const CategoryFormLoading = () => (
  <section
    className="container-md flex flex-col gap-4 py-6 md:py-10"
    aria-busy="true"
    data-testid="category-form-loading"
  >
    <Skeleton className="h-9 w-64" />
    <Skeleton className="h-96" />
  </section>
)
