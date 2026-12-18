import { FileUp } from 'lucide-react'

import { FormattedMessage } from '@/shared/components/intl'
import type { StatementImport } from '@/entities/import'

import { CancelImportButton } from '@/features/cancel-import'

import { CoinsIllustration } from '@/shared/components/common/illustrations'
import { PageBanner } from '@/shared/components/common/page-banner'
import { Icon } from '@/shared/components/primitives/icon'
import { Empty, EmptyDescription, EmptyMedia } from '@/shared/components/ui/empty'
import type { Locale } from '@/shared/services/intl/i18n.config'
import { getServerIntl } from '@/shared/services/intl/intl.server'

interface ImportsProps {
  locale: Locale
  /** Read by the server page: the newest first. */
  imports: StatementImport[]
}

/** The imports of the account, each with the operations it still holds and a way to cancel it. */
export const Imports = async ({ locale, imports }: ImportsProps) => {
  const intl = await getServerIntl(locale)

  return (
    <section className="container-md flex flex-col gap-6 py-6 md:py-10">
      <PageBanner
        title={<FormattedMessage id="imports.title" defaultMessage="Imports" />}
        description={
          <FormattedMessage
            id="imports.subtitle"
            defaultMessage="Every uploaded statement, with the option to cancel it"
          />
        }
        illustration={<CoinsIllustration className="h-auto w-full" />}
      />

      {imports.length ? (
        <ul className="flex flex-col divide-y overflow-hidden rounded-theme-lg border bg-card shadow-xs">
          {imports.map(({ id, createdAt, operations }) => (
            <li key={id} className="flex flex-row items-center justify-between gap-3 p-4">
              <div className="flex min-w-0 flex-col gap-0.5">
                <p className="text-body4-medium">
                  {intl.formatDate(`${createdAt.replace(/Z$/, '')}Z`, {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  })}
                </p>
                <p className="text-body5-normal text-muted-foreground">
                  {intl.formatMessage(
                    {
                      id: 'imports.operations',
                      defaultMessage: '{count, plural, one {# operation} other {# operations}}',
                    },
                    { count: operations },
                  )}
                </p>
              </div>
              <CancelImportButton id={id} operations={operations} />
            </li>
          ))}
        </ul>
      ) : (
        <Empty className="border bg-card">
          <EmptyMedia variant="icon">
            <Icon as={FileUp} />
          </EmptyMedia>
          <EmptyDescription>
            <FormattedMessage id="imports.empty" defaultMessage="There are no imports yet" />
          </EmptyDescription>
        </Empty>
      )}
    </section>
  )
}
