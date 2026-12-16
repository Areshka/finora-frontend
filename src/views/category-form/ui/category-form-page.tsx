import { ArrowLeft } from 'lucide-react'

import { FormattedMessage } from '@/shared/components/intl'
import type { Category } from '@/entities/category'

import { CategoryForm, DeleteCategoryButton } from '@/features/manage-category'

import { Icon } from '@/shared/components/primitives/icon'
import { LinkBase } from '@/shared/components/primitives/link-base'
import { Card } from '@/shared/components/ui/card'
import { Text } from '@/shared/components/ui/text'

interface CategoryFormPageProps {
  /** The category being changed; without it a new one is added. */
  category?: Category
  /** All of the account, for the choice of where the operations of a deleted one go. */
  categories?: Category[]
}

export const CategoryFormPage = ({ category, categories }: CategoryFormPageProps) => (
  <section className="container-md flex flex-col gap-4 py-6 md:py-10">
    <LinkBase
      href={'/categories' as '/'}
      className="flex w-fit flex-row items-center gap-2 py-1 text-body5-medium text-muted-foreground hover:text-foreground"
    >
      <Icon as={ArrowLeft} className="h-4 w-4 rtl:rotate-180" />
      <FormattedMessage id="categories.back" defaultMessage="Back to categories" />
    </LinkBase>

    <Text as="h1" variant="h4" weight="semibold">
      {category ? (
        <FormattedMessage id="categories.editTitle" defaultMessage="Edit category" />
      ) : (
        <FormattedMessage id="categories.addTitle" defaultMessage="Add category" />
      )}
    </Text>

    <Card className="p-4">
      <CategoryForm category={category} />
    </Card>

    {category ? (
      <div className="flex justify-center">
        <DeleteCategoryButton category={category} categories={categories ?? []} />
      </div>
    ) : null}
  </section>
)
