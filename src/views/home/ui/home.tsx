import { PublicStatsBlock, type PublicStats } from '@/entities/stats'

import { CoinsIllustration, PieIllustration } from '@/shared/components/common/illustrations'
import { FormattedMessage } from '@/shared/components/intl'
import { LinkBase } from '@/shared/components/primitives/link-base'
import { linkStyles } from '@/shared/components/ui/link'
import { Text } from '@/shared/components/ui/text'
import { cn } from '@/shared/lib/utils'

import { HeroActions } from './hero-actions'
import { StatementDemo } from './statement-demo'

// A real sequence: the numbers of the list say the order
const steps = [
  {
    key: 'upload',
    tint: 'border-azure-200 bg-linear-to-br from-azure-100 to-azure-50 dark:border-azure-900 dark:from-azure-900 dark:to-azure-950',
    badge: 'bg-azure-600 text-white dark:bg-azure-300 dark:text-azure-950',
    title: <FormattedMessage id="home.steps.upload" defaultMessage="Upload a statement" />,
    text: (
      <FormattedMessage
        id="home.features.import.text"
        defaultMessage="Upload an Excel statement with one or several cards. Operations are not added twice."
      />
    ),
  },
  {
    key: 'check',
    tint: 'border-yellow-200 bg-linear-to-br from-yellow-100 to-yellow-50 dark:border-yellow-400 dark:from-yellow-400 dark:to-yellow-500',
    badge: 'bg-yellow-300 text-white dark:bg-yellow-200 dark:text-yellow-500',
    title: <FormattedMessage id="home.steps.check" defaultMessage="Check the categories" />,
    text: (
      <FormattedMessage
        id="home.features.categories.text"
        defaultMessage="Finora suggests a category, you confirm it before anything is saved."
      />
    ),
  },
  {
    key: 'read',
    tint: 'border-success-border bg-linear-to-br from-green-100 to-success dark:from-green-900',
    badge: 'bg-green-300 text-white dark:bg-green-200 dark:text-green-500',
    title: <FormattedMessage id="home.steps.read" defaultMessage="See the month" />,
    text: (
      <FormattedMessage
        id="home.features.dashboard.text"
        defaultMessage="Income, expenses by category and what is left, on one page."
      />
    ),
  },
]

interface Props {
  stats: PublicStats | null
  locale: string
}

export const Home = ({ stats, locale }: Props) => {
  return (
    <div className="flex flex-col">
      <section className="relative isolate overflow-hidden bg-linear-to-br from-brand via-brand to-brand-surface text-brand-foreground">
        <span
          aria-hidden
          className="pointer-events-none absolute -end-24 -top-24 -z-10 size-96 rounded-full bg-brand-highlight/25 blur-3xl"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-32 start-1/4 -z-10 size-96 rounded-full bg-brand-warm/15 blur-3xl"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute -start-24 top-1/3 -z-10 size-72 rounded-full bg-brand-cool/20 blur-3xl"
        />
        <CoinsIllustration className="pointer-events-none absolute bottom-6 start-[44%] -z-10 hidden w-36 rotate-6 opacity-90 xl:block" />
        <PieIllustration className="pointer-events-none absolute -top-2 end-6 -z-10 hidden w-32 -rotate-6 opacity-80 xl:block" />
        <div className="container-xl grid items-center gap-12 py-12 lg:grid-cols-[1.2fr_1fr] lg:py-20">
          <div className="flex flex-col items-start gap-6">
            <Text variant="h1" as="h1" weight="bold" className="text-balance">
              <FormattedMessage id="home.hero.title" defaultMessage="See where your money goes" />
            </Text>
            <Text variant="body2" className="max-w-[52ch] text-brand-muted">
              <FormattedMessage
                id="home.hero.text"
                defaultMessage="Finora reads your PrivatBank statement, so you no longer retype expenses one by one."
              />
            </Text>
            <HeroActions />
          </div>

          <StatementDemo locale={locale} />
        </div>
      </section>

      <div className="container-xl flex flex-col gap-16 py-16">
        <section aria-labelledby="home-steps" className="flex flex-col gap-8">
          <Text id="home-steps" as="h2" variant="h4" weight="bold">
            <FormattedMessage id="home.steps.title" defaultMessage="How it works" />
          </Text>
          <ol className="grid gap-8 md:grid-cols-3">
            {steps.map(({ key, title, text, tint, badge }, index) => (
              <li
                key={key}
                className={cn('flex flex-col gap-3 rounded-theme-lg border p-5 shadow-xs', tint)}
              >
                <Text
                  as="span"
                  variant="h5"
                  weight="bold"
                  className={cn('flex size-10 items-center justify-center rounded-full', badge)}
                  aria-hidden
                >
                  {index + 1}
                </Text>
                <Text as="h3" variant="body1" weight="semibold">
                  {title}
                </Text>
                <Text variant="body3" className="text-muted-foreground">
                  {text}
                </Text>
              </li>
            ))}
          </ol>
          {/* `Link` of the design system cannot be rendered by a server component */}
          <LinkBase href="/guide" className={linkStyles({ className: 'self-start' })}>
            <FormattedMessage id="home.guide" defaultMessage="Read the full guide" />
          </LinkBase>
        </section>

        <PublicStatsBlock stats={stats} locale={locale} />
      </div>
    </div>
  )
}
