import { FormattedMessage } from '@/shared/components/intl'
import type { Category } from '@/entities/category'

import { Text } from '@/shared/components/ui/text'

import { ImportForm } from './import-form'

interface ImportProps {
  categories: Category[]
}

export const Import = ({ categories }: ImportProps) => (
  <section className="container-xl flex flex-col gap-6 py-6 md:py-10">
    <Text as="h1" variant="h4" weight="semibold">
      <FormattedMessage id="import.title" defaultMessage="Import a statement" />
    </Text>

    <ImportForm categories={categories} />
  </section>
)
