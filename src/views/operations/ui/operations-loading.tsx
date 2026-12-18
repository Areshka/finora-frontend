import { CoinsIllustration } from '@/shared/components/common/illustrations'
import { FormattedMessage } from '@/shared/components/intl'
import { PageBanner } from '@/shared/components/common/page-banner'
import { Skeleton } from '@/shared/components/ui/skeleton'

/** The page while the server reads the first month; it has the shape of the page itself. */
export const OperationsLoading = () => (
  <section
    className="container-md flex flex-col gap-6 py-6 md:py-10"
    aria-busy="true"
    data-testid="operations-loading"
  >
    <PageBanner
      title={<FormattedMessage id="operations.title" defaultMessage="Operations" />}
      description={
        <FormattedMessage
          id="operations.subtitle"
          defaultMessage="Everything you earned and spent in the month, with search and filters"
        />
      }
      illustration={<CoinsIllustration className="h-auto w-full" />}
      action={<Skeleton className="h-11 w-44 bg-brand-track" />}
    />
    <Skeleton className="h-15 w-full sm:w-72" />
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <Skeleton className="h-[78px]" />
      <Skeleton className="h-[78px]" />
      <Skeleton className="h-[78px] sm:col-span-2" />
    </div>
    <ul className="flex flex-col divide-y overflow-hidden rounded-theme-lg border bg-card">
      {Array.from({ length: 6 }, (_, index) => (
        <li key={index} className="flex flex-row items-start gap-1 p-4">
          <div className="flex min-w-0 flex-1 flex-row items-start gap-3">
            <Skeleton className="h-10 w-10 shrink-0 rounded-full" />
            <div className="flex flex-1 flex-col gap-2">
              <div className="flex flex-row justify-between gap-6">
                <Skeleton className="h-5 w-1/2" />
                <Skeleton className="h-5 w-20" />
              </div>
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="mt-1 h-6 w-24" />
            </div>
          </div>
          <Skeleton className="h-10 w-10 shrink-0" />
        </li>
      ))}
    </ul>
  </section>
)
