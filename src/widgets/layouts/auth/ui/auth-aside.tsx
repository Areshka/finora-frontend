'use client'

import { defineMessages, useIntl } from 'react-intl'

import { Text } from '@/shared/components/ui/text'

import { AuthBrand } from './auth-brand'

const messages = defineMessages({
  headline: { id: 'auth.aside.headline', defaultMessage: 'See where your money goes' },
  example: { id: 'auth.aside.example', defaultMessage: 'Example: spending in December' },
  groceries: { id: 'auth.aside.groceries', defaultMessage: 'Groceries' },
  housing: { id: 'auth.aside.housing', defaultMessage: 'Housing' },
  transport: { id: 'auth.aside.transport', defaultMessage: 'Transport' },
})

// Made-up figures: they show what the app is for and are labelled as an example
const TOTAL = 18450
const CATEGORIES = [
  { message: messages.groceries, amount: 7200, bar: 'bg-brand-highlight' },
  { message: messages.housing, amount: 6500, bar: 'bg-brand-warm' },
  { message: messages.transport, amount: 4750, bar: 'bg-brand-cool' },
]

export const AuthAside = () => {
  const intl = useIntl()
  const money = (value: number) =>
    intl.formatNumber(value, {
      style: 'currency',
      currency: 'UAH',
      currencyDisplay: 'narrowSymbol',
      maximumFractionDigits: 0,
    })

  return (
    <aside className="hidden bg-brand text-brand-foreground lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:p-12">
      <AuthBrand className="self-start text-brand-highlight" />

      <div className="m-auto flex w-full max-w-[420px] flex-col gap-8">
        <Text variant="h4" weight="bold">
          {intl.formatMessage(messages.headline)}
        </Text>

        <div className="flex flex-col gap-5 rounded-2xl bg-brand-surface p-6">
          <div className="flex flex-col gap-1">
            <Text variant="body5" className="text-brand-muted">
              {intl.formatMessage(messages.example)}
            </Text>
            <Text variant="h4" weight="bold">
              {money(TOTAL)}
            </Text>
          </div>

          <ul className="flex flex-col gap-4">
            {CATEGORIES.map(({ message, amount, bar }) => (
              <li key={message.id} className="flex flex-col gap-2">
                <div className="flex justify-between gap-4">
                  <Text as="span" variant="body5">
                    {intl.formatMessage(message)}
                  </Text>
                  <Text as="span" variant="body5">
                    {money(amount)}
                  </Text>
                </div>
                <div aria-hidden className="h-1.5 rounded-full bg-brand-track">
                  <div
                    className={`h-full rounded-full ${bar}`}
                    style={{ width: `${Math.round((amount / TOTAL) * 100)}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  )
}
