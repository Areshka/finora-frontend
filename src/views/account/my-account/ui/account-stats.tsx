import { FormattedMessage } from '@/shared/components/intl'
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
        value: imports,
        label: <FormattedMessage id="account.stats.imports" defaultMessage="Imports" />,
      },
      {
        key: 'operations',
        value: importedOperations,
        label: (
          <FormattedMessage id="account.stats.operations" defaultMessage="Imported operations" />
        ),
      },
      {
        key: 'categories',
        value: categories,
        label: <FormattedMessage id="account.stats.categories" defaultMessage="Categories" />,
      },
    ].map(({ key, value, label }) => (
      <div
        key={key}
        className="flex min-w-0 flex-col gap-0.5 rounded-theme-lg border bg-card p-3 shadow-xs"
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
