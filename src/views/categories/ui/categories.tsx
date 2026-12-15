import { Tags } from 'lucide-react'

import { FormattedMessage } from '@/shared/components/intl'
import { type Category, getCategoryIcon, getCategoryTone } from '@/entities/category'

import { AddCategoryForm, DeleteCategoryButton } from '@/features/manage-category'

import { Icon } from '@/shared/components/primitives/icon'
import { Card } from '@/shared/components/ui/card'
import { Empty, EmptyDescription, EmptyMedia } from '@/shared/components/ui/empty'
import { Text } from '@/shared/components/ui/text'
import { cn } from '@/shared/lib/utils'

interface CategoriesProps {
  /** Read by the server page. */
  categories: Category[]
}

/** The categories of the account: add one, or delete one and move its operations. */
export const Categories = ({ categories }: CategoriesProps) => (
  <section className="container-md flex flex-col gap-6 py-6 md:py-10">
    <Text as="h1" variant="h4" weight="semibold">
      <FormattedMessage id="categories.title" defaultMessage="Categories" />
    </Text>

    <Card className="border-accent bg-accent/30 p-4">
      <AddCategoryForm />
    </Card>

    {categories.length ? (
      <ul className="flex flex-col divide-y overflow-hidden rounded-theme-lg border bg-card shadow-xs">
        {categories.map((category) => (
          <li
            key={category.id}
            className="flex flex-row items-center justify-between gap-3 py-2 ps-4 pe-2 transition-colors hover:bg-muted/50"
          >
            <div className="flex min-w-0 flex-row items-center gap-3">
              <span
                aria-hidden
                className={cn(
                  'flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-body5-semibold',
                  getCategoryTone(category.id),
                )}
              >
                <Icon as={getCategoryIcon(category)} className="h-4 w-4" />
              </span>
              <span className="min-w-0 wrap-anywhere text-body4-medium">{category.name}</span>
            </div>
            <DeleteCategoryButton category={category} categories={categories} />
          </li>
        ))}
      </ul>
    ) : (
      <Empty className="border bg-card">
        <EmptyMedia variant="icon">
          <Icon as={Tags} />
        </EmptyMedia>
        <EmptyDescription>
          <FormattedMessage id="categories.empty" defaultMessage="There are no categories yet" />
        </EmptyDescription>
      </Empty>
    )}
  </section>
)
