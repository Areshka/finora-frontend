import { Plus, Tags } from 'lucide-react'

import { FormattedMessage } from '@/shared/components/intl'
import { type Category, getCategoryColor, getCategoryIcon } from '@/entities/category'

import { TagsIllustration } from '@/shared/components/common/illustrations'
import { PageBanner } from '@/shared/components/common/page-banner'
import { Icon } from '@/shared/components/primitives/icon'
import { LinkBase } from '@/shared/components/primitives/link-base'
import { Card } from '@/shared/components/ui/card'
import { Empty, EmptyDescription, EmptyMedia } from '@/shared/components/ui/empty'
import { cn } from '@/shared/lib/utils'

interface CategoriesProps {
  /** Read by the server page. */
  categories: Category[]
}

/** The categories of the account as a grid; each leads to its own page. */
export const Categories = ({ categories }: CategoriesProps) => (
  <section className="container-md flex flex-col gap-6 py-6 md:py-10">
    <PageBanner
      title={<FormattedMessage id="categories.title" defaultMessage="Categories" />}
      description={
        <FormattedMessage
          id="categories.subtitle"
          defaultMessage="Groups of spending: Finora uses them to suggest a category for each line"
        />
      }
      illustration={<TagsIllustration className="h-auto w-full" />}
      action={
        <LinkBase
          href={'/categories/new' as '/'}
          className="flex h-11 flex-row items-center gap-2 rounded-theme-md bg-brand-highlight px-4 text-body5-semibold text-brand transition-opacity hover:opacity-90"
        >
          <Icon as={Plus} className="h-4 w-4" />
          <FormattedMessage id="categories.addTitle" defaultMessage="Add category" />
        </LinkBase>
      }
    />

    {categories.length ? (
      <Card className="p-1 sm:p-3">
        <ul className="grid grid-cols-4 gap-y-2 sm:grid-cols-5 md:grid-cols-6">
          {categories.map((category) => (
            <li key={category.id} className="min-w-0">
              <LinkBase
                href={`/categories/${category.id}/edit` as '/'}
                className="flex h-full flex-col items-center justify-start gap-2 rounded-theme-md py-2 sm:px-1 transition-colors hover:bg-muted/50"
              >
                <span
                  aria-hidden
                  className={cn(
                    'flex h-14 w-14 shrink-0 sm:h-16 sm:w-16 items-center justify-center rounded-full',
                    getCategoryColor(category).soft,
                    getCategoryColor(category).text,
                  )}
                >
                  <Icon as={getCategoryIcon(category)} className="h-7 w-7" />
                </span>
                <span className="w-full text-center text-[11px] leading-tight font-medium wrap-anywhere sm:text-xs">
                  {category.name}
                </span>
              </LinkBase>
            </li>
          ))}
        </ul>
      </Card>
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
