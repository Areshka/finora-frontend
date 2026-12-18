import { ProfileIllustration } from '@/shared/components/common/illustrations'
import { PageBanner } from '@/shared/components/common/page-banner'
import { FormattedMessage } from '@/shared/components/intl'
import { Skeleton } from '@/shared/components/ui/skeleton'

const Loading = () => (
  <section className="flex min-w-0 flex-col gap-6" aria-busy="true">
    <PageBanner
      as="h2"
      title={<FormattedMessage id="account.title" defaultMessage="My Account" />}
      description={<Skeleton className="h-5 w-56 bg-brand-track" />}
      illustration={<ProfileIllustration className="h-auto w-full" />}
    />
    <div className="grid grid-cols-3 gap-3">
      <Skeleton className="h-[66px]" />
      <Skeleton className="h-[66px]" />
      <Skeleton className="h-[66px]" />
    </div>
    <Skeleton className="h-72 w-full" />
    <Skeleton className="h-40 w-full" />
    <Skeleton className="h-60 w-full" />
  </section>
)

export default Loading
