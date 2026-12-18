import { TagsIllustration } from '@/shared/components/common/illustrations'
import { FormattedMessage } from '@/shared/components/intl'
import { PageBanner } from '@/shared/components/common/page-banner'
import { Skeleton } from '@/shared/components/ui/skeleton'

/** The page of one category while the server reads it. */
export const CategoryFormLoading = ({ isNew = false }: { isNew?: boolean }) => (
  <section
    className="container-md flex flex-col gap-4 py-6 md:py-10"
    aria-busy="true"
    data-testid="category-form-loading"
  >
    <PageBanner
      title={
        isNew ? (
          <FormattedMessage id="categories.addTitle" defaultMessage="Add category" />
        ) : (
          <FormattedMessage id="categories.editTitle" defaultMessage="Edit category" />
        )
      }
      illustration={<TagsIllustration className="h-auto w-full" />}
    />
    <Skeleton className="h-96" />
  </section>
)
