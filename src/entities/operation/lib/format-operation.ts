import type { IntlShape } from '@formatjs/intl'

type Formatter<TKey extends keyof IntlShape> = Pick<IntlShape, TKey>

import type { Operation } from '../api/api'

/** A decimal string of the API, in hryvnias and the language of the screen. */
export const formatAmount = ({ formatNumber }: Formatter<'formatNumber'>, amount: string) =>
  formatNumber(Number(amount), { style: 'currency', currency: 'UAH' })

type OperationWhen = Pick<Operation, 'occurredAt'>
type OperationMeta = Pick<Operation, 'cardLast4' | 'bankCategory'>

/** The day and the time. The statement names no time zone, so the time is shown as written. */
export const formatOperationDate = (
  { formatDate }: Formatter<'formatDate'>,
  { occurredAt }: OperationWhen,
) =>
  [
    formatDate(`${occurredAt}Z`, { dateStyle: 'medium', timeZone: 'UTC' }),
    formatDate(`${occurredAt}Z`, { timeStyle: 'short', timeZone: 'UTC' }),
  ].join(' · ')

/** Which card and the bank's word, as one line; empty when the statement gives neither. */
export const formatOperationMeta = ({ cardLast4, bankCategory }: OperationMeta) =>
  [cardLast4 ? `•••• ${cardLast4}` : '', bankCategory].filter(Boolean).join(' · ')
