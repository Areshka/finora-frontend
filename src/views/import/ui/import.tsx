import { FormattedMessage } from '@/shared/components/intl'
import type { Category } from '@/entities/category'

import { UploadIllustration } from '@/shared/components/common/illustrations'
import { PageBanner } from '@/shared/components/common/page-banner'

import { ImportForm } from './import-form'

interface ImportProps {
  categories: Category[]
}

export const Import = ({ categories }: ImportProps) => (
  <section className="container-md flex flex-col gap-6 py-6 md:py-10">
    <PageBanner
      title={<FormattedMessage id="import.title" defaultMessage="Import a statement" />}
      description={
        <FormattedMessage
          id="import.subtitle"
          defaultMessage="Upload a PrivatBank statement and check the categories Finora suggests"
        />
      }
      illustration={<UploadIllustration className="h-auto w-full" />}
    />

    <ImportForm categories={categories} />
  </section>
)
