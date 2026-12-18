import { PieIllustration } from '@/shared/components/common/illustrations'
import { FormattedMessage } from '@/shared/components/intl'
import { PageBanner } from '@/shared/components/common/page-banner'
import { Skeleton } from '@/shared/components/ui/skeleton'

/** The page while the server reads the month; it has the shape of the page itself. */
export const DashboardLoading = () => (
  <section
    className="container-md flex flex-col gap-6 py-6 md:py-10"
    aria-busy="true"
    data-testid="dashboard-loading"
  >
    <PageBanner
      title={<FormattedMessage id="dashboard.title" defaultMessage="Dashboard" />}
      description={
        <FormattedMessage
          id="dashboard.subtitle"
          defaultMessage="Income, expenses and what is left this month"
        />
      }
      illustration={<PieIllustration className="h-auto w-full" />}
    />
    <Skeleton className="h-15 w-full sm:w-72" />
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <Skeleton className="h-[78px]" />
      <Skeleton className="h-[78px]" />
      <Skeleton className="h-[78px]" />
    </div>
    <Skeleton className="h-32 w-full" />
    <Skeleton className="h-64 w-full" />
  </section>
)
