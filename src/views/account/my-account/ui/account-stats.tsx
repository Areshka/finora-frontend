import { FormattedMessage } from '@/shared/components/intl'
import { cn } from '@/shared/lib/utils'
import { Text } from '@/shared/components/ui/text'

export interface AccountStatsData {
  categories: number
  imports: number
  /** Operations the imports still hold; manual ones are not counted. */
  importedOperations: number
}

/** What the account holds, as three numbers under the name. */
export const AccountStats = ({ categories, imports, importedOperations }: AccountStatsData) => (
  <div className="grid grid-cols-3 gap-3">
    {[
      {
        key: 'imports',
        tint: 'border-azure-200 bg-linear-to-br from-azure-100 to-azure-50 dark:border-azure-900 dark:from-azure-900 dark:to-azure-950',
        value: imports,
        label: <FormattedMessage id="account.stats.imports" defaultMessage="Imports" />,
      },
      {
        key: 'operations',
        tint: 'border-success-border bg-linear-to-br from-green-100 to-success dark:from-green-900',
        value: importedOperations,
        label: (
          <FormattedMessage id="account.stats.operations" defaultMessage="Imported operations" />
        ),
      },
      {
        key: 'categories',
        tint: 'border-yellow-200 bg-linear-to-br from-yellow-100 to-yellow-50 dark:border-yellow-400 dark:from-yellow-400 dark:to-yellow-500',
        value: categories,
        label: <FormattedMessage id="account.stats.categories" defaultMessage="Categories" />,
      },
    ].map(({ key, value, label, tint }) => (
      <div
        key={key}
        className={cn('flex min-w-0 flex-col gap-0.5 rounded-theme-lg border p-3 shadow-xs', tint)}
      >
        <Text as="span" variant="h5" weight="semibold">
          {value}
        </Text>
        <Text as="span" variant="body5" className="text-muted-foreground">
          {label}
        </Text>
      </div>
    ))}
  </div>
)
