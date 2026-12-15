import type { IntlShape } from '@formatjs/intl'

type Formatter<TKey extends keyof IntlShape> = Pick<IntlShape, TKey>

import type { Operation } from '../api/api'

/** A decimal string of the API, in hryvnias and the language of the screen. */
export const formatAmount = ({ formatNumber }: Formatter<'formatNumber'>, amount: string) =>
  formatNumber(Number(amount), { style: 'currency', currency: 'UAH' })

/** When, which card and the bank's word, as one line. The statement names no time zone, so the time is shown as written. */
export const formatOperationDetails = (
  { formatDate }: Formatter<'formatDate'>,
  {
    occurredAt,
    cardLast4,
    bankCategory,
  }: Pick<Operation, 'occurredAt' | 'cardLast4' | 'bankCategory'>,
) =>
  [
    formatDate(`${occurredAt}Z`, { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }),
    cardLast4 ? `•••• ${cardLast4}` : '',
    bankCategory,
  ]
    .filter(Boolean)
    .join(' · ')
