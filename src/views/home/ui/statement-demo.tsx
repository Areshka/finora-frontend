import { getCategoryColor, CATEGORY_ICONS } from '@/entities/category'

import { FormattedMessage } from '@/shared/components/intl'
import { Icon } from '@/shared/components/primitives/icon'
import { Text } from '@/shared/components/ui/text'
import { formatNumber } from '@/shared/services/formatters/format-number'
import { cn } from '@/shared/lib/utils'

// Made-up lines, labelled as an example. The delays are whole class names, so they are generated
const rows = [
  {
    key: 'shop',
    description: (
      <FormattedMessage id="home.demo.shop" defaultMessage="Supermarket, card •• 4512" />
    ),
    category: <FormattedMessage id="home.demo.groceries" defaultMessage="Groceries" />,
    amount: -486.2,
    color: 3,
    icon: CATEGORY_ICONS['shopping-cart'],
    delay: 'delay-300',
  },
  {
    key: 'fuel',
    description: <FormattedMessage id="home.demo.fuel" defaultMessage="Petrol station" />,
    category: <FormattedMessage id="home.demo.transport" defaultMessage="Transport" />,
    amount: -1200,
    color: 1,
    icon: CATEGORY_ICONS.fuel,
    delay: 'delay-700',
  },
  {
    key: 'pharmacy',
    description: <FormattedMessage id="home.demo.pharmacy" defaultMessage="Pharmacy" />,
    category: <FormattedMessage id="home.demo.health" defaultMessage="Health" />,
    amount: -312.5,
    color: 5,
    icon: CATEGORY_ICONS.pill,
    delay: 'delay-1000',
  },
  {
    key: 'transfer',
    description: <FormattedMessage id="home.demo.transfer" defaultMessage="To my other card" />,
    category: <FormattedMessage id="home.demo.ownTransfer" defaultMessage="Not an expense" />,
    amount: -3000,
    color: 0,
    icon: CATEGORY_ICONS.repeat,
    delay: 'delay-[1300ms]',
  },
]

/** What an import does to a statement: each line of the bank gets its category. */
export const StatementDemo = ({ locale }: { locale: string }) => (
  <figure className="flex w-full flex-col gap-3">
    <ul className="flex flex-col divide-y divide-brand-track rounded-2xl bg-brand-surface px-5">
      {rows.map(({ key, description, category, amount, color, icon, delay }) => (
        <li key={key} className="flex flex-col gap-2 py-4">
          <div className="flex flex-row items-baseline justify-between gap-4">
            <Text as="span" variant="body4">
              {description}
            </Text>
            <Text as="span" variant="body4" weight="semibold" className="shrink-0 tabular-nums">
              {formatNumber(amount, { minimumFractionDigits: 2 }, locale)} ₴
            </Text>
          </div>
          <span
            className={cn(
              'inline-flex flex-row items-center gap-2 self-start rounded-full bg-brand-track py-1 ps-1 pe-3',
              'animate-in fade-in slide-in-from-left-4 fill-mode-both duration-500 motion-reduce:animate-none',
              delay,
            )}
          >
            <span
              className={cn(
                'inline-flex h-6 w-6 flex-row items-center justify-center rounded-full text-white',
                getCategoryColor({ color }).solid,
              )}
            >
              <Icon as={icon} className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <Text as="span" variant="body5">
              {category}
            </Text>
          </span>
        </li>
      ))}
    </ul>
    <figcaption>
      <Text variant="body5" className="text-brand-muted">
        <FormattedMessage
          id="home.demo.caption"
          defaultMessage="An example: lines of a statement and the categories Finora suggests"
        />
      </Text>
    </figcaption>
  </figure>
)
