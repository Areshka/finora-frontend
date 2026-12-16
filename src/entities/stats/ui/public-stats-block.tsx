import { FormattedMessage } from '@/shared/components/intl'
import { Text } from '@/shared/components/ui/text'
import { formatDate } from '@/shared/services/formatters/format-date'
import { formatNumber } from '@/shared/services/formatters/format-number'

import type { PublicStats } from '../api/api'

interface Props {
  stats: PublicStats | null
  locale: string
}

export const PublicStatsBlock = ({ stats, locale }: Props) => {
  if (!stats) return null

  // The story of the two totals is their ratio: how much nobody had to retype
  const share = stats.recorded > 0 ? Math.round((stats.imported / stats.recorded) * 100) : 0

  return (
    <section
      aria-labelledby="home-stats"
      className="grid gap-10 rounded-2xl bg-brand p-6 text-brand-foreground sm:p-10 lg:grid-cols-[1fr_1.4fr] lg:items-end"
    >
      <div className="flex flex-col gap-6 lg:self-stretch lg:justify-between">
        <Text id="home-stats" as="h2" variant="h4" weight="bold">
          <FormattedMessage id="home.stats.title" defaultMessage="Finora in numbers" />
        </Text>

        <dl className="flex flex-col-reverse gap-1">
          <dt>
            <Text variant="body3" className="text-brand-muted">
              <FormattedMessage id="home.stats.recorded" defaultMessage="Operations recorded" />
            </Text>
          </dt>
          <dd data-testid="stats-recorded">
            <Text as="span" variant="h1" weight="bold" className="tabular-nums">
              {formatNumber(stats.recorded, undefined, locale)}
            </Text>
          </dd>
        </dl>
      </div>

      <div className="flex flex-col gap-4">
        <dl className="flex flex-row flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <dt>
            <Text variant="body3">
              <FormattedMessage
                id="home.stats.imported"
                defaultMessage="Added from statements, without retyping"
              />
            </Text>
          </dt>
          <dd data-testid="stats-imported">
            <Text as="span" variant="h4" weight="bold" className="tabular-nums">
              {formatNumber(stats.imported, undefined, locale)}
            </Text>
          </dd>
        </dl>

        {/* An SVG, because its width is data and inline styles are not used here */}
        <svg aria-hidden="true" className="h-3 w-full overflow-hidden rounded-full bg-brand-track">
          <rect width={`${share}%`} height="100%" className="fill-brand-highlight" />
        </svg>

        <div className="flex flex-row flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <Text as="span" variant="h5" weight="bold" className="text-brand-highlight tabular-nums">
            {formatNumber(share / 100, { style: 'percent' }, locale)}
          </Text>
          <Text variant="body5" className="text-brand-muted">
            <FormattedMessage
              id="home.stats.updated"
              defaultMessage="Updated {time}"
              values={{
                time: (
                  <time dateTime={stats.readAt}>
                    {formatDate(
                      stats.readAt,
                      { dateStyle: 'long', timeStyle: 'short', timeZone: 'Europe/Kyiv' },
                      locale,
                    )}
                  </time>
                ),
              }}
            />
          </Text>
        </div>
      </div>
    </section>
  )
}
