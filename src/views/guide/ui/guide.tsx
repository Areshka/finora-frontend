import type { ReactNode } from 'react'

import { FormattedMessage } from '@/shared/components/intl'
import { UploadIllustration } from '@/shared/components/common/illustrations'
import { PageBanner } from '@/shared/components/common/page-banner'
import { Image } from '@/shared/components/primitives/image'
import { Text } from '@/shared/components/ui/text'
import { getServerIntl } from '@/shared/services/intl/intl.server'
import type { Locale } from '@/shared/services/intl/i18n.config'

import { GuideCta } from './guide-cta'

interface Section {
  id: string
  title: ReactNode
  body: ReactNode
  /** The screen under the text: a file of `public/static/guide/<locale>` */
  screen?: { name: string; alt: string }
}

const Paragraph = ({ children }: { children: ReactNode }) => (
  <Text variant="body3" className="max-w-[70ch] text-foreground">
    {children}
  </Text>
)

const Points = ({ children }: { children: ReactNode }) => (
  <ul className="flex max-w-[70ch] list-disc flex-col gap-2 ps-5 text-body3-normal marker:text-primary">
    {children}
  </ul>
)

interface GuideProps {
  locale: Locale
}

/** Where to start and what each page of Finora is for: static, the same for a guest and a member. */
export const Guide = async ({ locale }: GuideProps) => {
  const intl = await getServerIntl(locale)

  const sections: Section[] = [
    {
      id: 'start',
      title: <FormattedMessage id="guide.start.title" defaultMessage="Getting started" />,
      body: (
        <>
          <Paragraph>
            <FormattedMessage
              id="guide.start.p1"
              defaultMessage="Create an account with an email and a password, or with Google. We send a code to your email: enter it to confirm the account."
            />
          </Paragraph>
          <Paragraph>
            <FormattedMessage
              id="guide.start.p2"
              defaultMessage="After that you land on the dashboard. Next time just sign in."
            />
          </Paragraph>
        </>
      ),
    },
    {
      id: 'import',
      title: <FormattedMessage id="guide.import.title" defaultMessage="Import a statement" />,
      body: (
        <>
          <Paragraph>
            <FormattedMessage
              id="guide.import.p1"
              defaultMessage="In the PrivatBank app, export your statement as an Excel file (.xlsx). One card or several cards in one file both work."
            />
          </Paragraph>
          <Paragraph>
            <FormattedMessage
              id="guide.import.p2"
              defaultMessage="Open Import and drop the file on the page, or choose it. It must be .xlsx and no larger than 5 MB. The file itself is not stored: Finora only reads the operations."
            />
          </Paragraph>
          <Paragraph>
            <FormattedMessage
              id="guide.import.p3"
              defaultMessage="Finora shows what it found and suggests a category for each operation. Set the ones it could not guess, correct the wrong ones, then save."
            />
          </Paragraph>
        </>
      ),
      screen: {
        name: 'import',
        alt: intl.formatMessage({
          id: 'guide.import.alt',
          defaultMessage: 'The Import page with a place to drop the statement file',
        }),
      },
    },
    {
      id: 'auto',
      title: <FormattedMessage id="guide.auto.title" defaultMessage="What Finora does for you" />,
      body: (
        <Points>
          <li>
            <FormattedMessage
              id="guide.auto.duplicates"
              defaultMessage="Nothing is added twice: upload the same statement again and nothing changes."
            />
          </li>
          <li>
            <FormattedMessage
              id="guide.auto.transfers"
              defaultMessage="Transfers between your own cards count as neither income nor expenses."
            />
          </li>
          <li>
            <FormattedMessage
              id="guide.auto.remembers"
              defaultMessage="Your corrections are remembered and used for the next imports."
            />
          </li>
          <li>
            <FormattedMessage
              id="guide.auto.match"
              defaultMessage="If an operation of the statement was already added by hand, Finora shows the match and you decide whether it is the same one."
            />
          </li>
        </Points>
      ),
    },
    {
      id: 'operations',
      title: <FormattedMessage id="guide.manual.title" defaultMessage="Add operations by hand" />,
      body: (
        <>
          <Paragraph>
            <FormattedMessage
              id="guide.manual.p1"
              defaultMessage="Open Operations and press Add operation: date, amount, category and a description. Use it for cash and anything the statement does not hold."
            />
          </Paragraph>
          <Paragraph>
            <FormattedMessage
              id="guide.manual.p2"
              defaultMessage="Any operation can be edited or deleted. To find one, search by description or filter by category and amount."
            />
          </Paragraph>
        </>
      ),
      screen: {
        name: 'operations',
        alt: intl.formatMessage({
          id: 'guide.manual.alt',
          defaultMessage: 'The Operations page: month totals, search and filters',
        }),
      },
    },
    {
      id: 'categories',
      title: <FormattedMessage id="guide.categories.title" defaultMessage="Categories" />,
      body: (
        <>
          <Paragraph>
            <FormattedMessage
              id="guide.categories.p1"
              defaultMessage="Categories group your spending. Add your own, change a name, icon or colour, or delete one."
            />
          </Paragraph>
          <Paragraph>
            <FormattedMessage
              id="guide.categories.p2"
              defaultMessage="If a category has operations, Finora asks where to move them before it is deleted."
            />
          </Paragraph>
        </>
      ),
      screen: {
        name: 'categories',
        alt: intl.formatMessage({
          id: 'guide.categories.alt',
          defaultMessage: 'The Categories page: a grid of categories with icons',
        }),
      },
    },
    {
      id: 'dashboard',
      title: <FormattedMessage id="guide.dashboard.title" defaultMessage="Reading the dashboard" />,
      body: (
        <>
          <Paragraph>
            <FormattedMessage
              id="guide.dashboard.p1"
              defaultMessage="Pick a month at the top. The dashboard shows:"
            />
          </Paragraph>
          <Points>
            <li>
              <FormattedMessage
                id="guide.dashboard.totals"
                defaultMessage="Income and expenses of the month."
              />
            </li>
            <li>
              <FormattedMessage
                id="guide.dashboard.balance"
                defaultMessage="Free balance: income minus expenses."
              />
            </li>
            <li>
              <FormattedMessage
                id="guide.dashboard.used"
                defaultMessage="Income used: the share of the income already spent."
              />
            </li>
            <li>
              <FormattedMessage
                id="guide.dashboard.daily"
                defaultMessage="Daily limit: the free balance divided by the days left in the month."
              />
            </li>
            <li>
              <FormattedMessage
                id="guide.dashboard.change"
                defaultMessage="Change: how the expenses compare with the month before."
              />
            </li>
          </Points>
          <Paragraph>
            <FormattedMessage
              id="guide.dashboard.p2"
              defaultMessage="Expenses by category come as a chart and a list."
            />
          </Paragraph>
        </>
      ),
      screen: {
        name: 'dashboard',
        alt: intl.formatMessage({
          id: 'guide.dashboard.alt',
          defaultMessage: 'The dashboard: income, expenses, balance and a chart by category',
        }),
      },
    },
    {
      id: 'good-to-know',
      title: <FormattedMessage id="guide.cases.title" defaultMessage="Good to know" />,
      body: (
        <Points>
          <li>
            <FormattedMessage
              id="guide.cases.refund"
              defaultMessage="A refund (for a purchase, a debt, someone's share) is incoming money that does not count as income: it reduces expenses."
            />
          </li>
          <li>
            <FormattedMessage
              id="guide.cases.cash"
              defaultMessage="A cash withdrawal is an expense: you choose its category. Do not add purchases paid with that cash by hand, or the money is counted twice."
            />
          </li>
          <li>
            <FormattedMessage
              id="guide.cases.month"
              defaultMessage="For an income you can choose the month it belongs to: a salary received on 27 November can count in December."
            />
          </li>
          <li>
            <FormattedMessage
              id="guide.cases.currency"
              defaultMessage="All amounts are in hryvnias. Exchanging currency into hryvnias is ordinary income."
            />
          </li>
        </Points>
      ),
    },
    {
      id: 'cancel-import',
      title: <FormattedMessage id="guide.cancel.title" defaultMessage="Cancel an import" />,
      body: (
        <Paragraph>
          <FormattedMessage
            id="guide.cancel.p1"
            defaultMessage="Uploaded the wrong file? Open Imports and press Cancel next to it. All operations of that file are removed together; operations you added by hand stay."
          />
        </Paragraph>
      ),
      screen: {
        name: 'imports',
        alt: intl.formatMessage({
          id: 'guide.cancel.alt',
          defaultMessage: 'The Imports page: uploaded statements with a Cancel button',
        }),
      },
    },
    {
      id: 'profile',
      title: <FormattedMessage id="guide.profile.title" defaultMessage="Your profile" />,
      body: (
        <Paragraph>
          <FormattedMessage
            id="guide.profile.p1"
            defaultMessage="In My profile you change your details and language, change the password or delete the account."
          />
        </Paragraph>
      ),
    },
  ]

  const contents = (
    <ol className="flex flex-col gap-1">
      {sections.map(({ id, title }) => (
        <li key={id}>
          <a
            href={`#${id}`}
            className="flex min-h-9 items-center rounded-theme-md px-2 text-body5-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
          >
            {title}
          </a>
        </li>
      ))}
    </ol>
  )

  return (
    <div className="container-xl flex flex-col gap-8 py-6 md:py-10">
      <PageBanner
        title={<FormattedMessage id="guide.title" defaultMessage="How to use Finora" />}
        description={
          <FormattedMessage
            id="guide.subtitle"
            defaultMessage="From the first statement to reading your month, step by step"
          />
        }
        illustration={<UploadIllustration className="h-auto w-full" />}
      />

      <div className="grid gap-8 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-12">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          {/* A phone keeps the contents folded; a wide screen keeps them beside the text */}
          <details className="rounded-theme-lg border bg-card p-3 lg:hidden">
            <summary className="min-h-9 cursor-pointer text-body4-semibold">
              <FormattedMessage id="guide.contents" defaultMessage="Contents" />
            </summary>
            <nav
              aria-label={intl.formatMessage({
                id: 'guide.contents',
                defaultMessage: 'Contents',
              })}
              className="pt-2"
            >
              {contents}
            </nav>
          </details>
          <nav
            aria-label={intl.formatMessage({ id: 'guide.contents', defaultMessage: 'Contents' })}
            className="hidden lg:block"
          >
            {contents}
          </nav>
        </aside>

        <article className="flex min-w-0 flex-col gap-12">
          {sections.map(({ id, title, body, screen }) => (
            <section
              key={id}
              id={id}
              aria-labelledby={`${id}-title`}
              className="flex scroll-mt-24 flex-col gap-4"
            >
              <Text id={`${id}-title`} as="h2" variant="h5" weight="bold">
                {title}
              </Text>
              {body}
              {screen ? (
                <Image
                  src={`/static/guide/${locale}/${screen.name}.jpg`}
                  alt={screen.alt}
                  width={800}
                  height={500}
                  className="h-auto w-full max-w-3xl rounded-theme-lg border shadow-sm"
                  sizes="(min-width: 1024px) 48rem, 100vw"
                />
              ) : null}
            </section>
          ))}

          <div className="flex flex-row">
            <GuideCta />
          </div>
        </article>
      </div>
    </div>
  )
}
