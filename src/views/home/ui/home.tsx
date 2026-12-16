import { PublicStatsBlock, type PublicStats } from '@/entities/stats'

import { FormattedMessage } from '@/shared/components/intl'
import { Text } from '@/shared/components/ui/text'

import { HeroActions } from './hero-actions'
import { StatementDemo } from './statement-demo'

// A real sequence: the numbers of the list say the order
const steps = [
  {
    key: 'upload',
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
      <section className="bg-brand text-brand-foreground">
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
            {steps.map(({ key, title, text }, index) => (
              <li key={key} className="flex flex-col gap-3 border-t-2 border-primary pt-4">
                <Text as="span" variant="h3" weight="bold" className="text-primary" aria-hidden>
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
        </section>

        <PublicStatsBlock stats={stats} locale={locale} />
      </div>
    </div>
  )
}
