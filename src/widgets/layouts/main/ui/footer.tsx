import { Logo } from '@/shared/components/common/logo'
import { SwitchLanguage } from '@/shared/components/common/switch-language'
import { FormattedMessage } from '@/shared/components/intl'
import { LinkBase } from '@/shared/components/primitives/link-base'
import { Text } from '@/shared/components/ui/text'

import { FooterCopyright } from './footer-copyright'

export const Footer = () => {
  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="container-xl flex flex-col gap-4 py-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-4">
            <Logo className="self-start" />
            <Text variant="body5" className="max-w-sm text-muted-foreground">
              <FormattedMessage
                id="footer.tagline"
                defaultMessage="Keep track of your money: import a bank statement and see where it goes."
              />
            </Text>
          </div>

          <nav className="flex flex-row flex-wrap items-center gap-4">
            <Text as="h2" variant="body5" className="sr-only">
              <FormattedMessage id="footer.legal" defaultMessage="Legal" />
            </Text>
            <LinkBase
              href="/guide"
              className="min-h-11 items-center justify-start rounded-theme-md text-muted-foreground transition-colors hover:text-foreground hover:underline focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring md:min-h-8"
            >
              <Text as="span" variant="body5" weight="medium">
                <FormattedMessage id="footer.guide" defaultMessage="Guide" />
              </Text>
            </LinkBase>
            <LinkBase
              href="/terms-and-conditions"
              className="min-h-11 items-center justify-start rounded-theme-md text-muted-foreground transition-colors hover:text-foreground hover:underline focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring md:min-h-8"
            >
              <Text as="span" variant="body5" weight="medium">
                <FormattedMessage id="footer.terms" defaultMessage="Terms and Conditions" />
              </Text>
            </LinkBase>
            {/* The one place a guest can change the language */}
            <SwitchLanguage />
          </nav>
        </div>

        <Text variant="body5" className="border-t border-border pt-3 text-muted-foreground">
          <FooterCopyright />
        </Text>
      </div>
    </footer>
  )
}
