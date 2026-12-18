import { Logo } from '@/shared/components/common/logo'
import { SwitchLanguage } from '@/shared/components/common/switch-language'
import { FormattedMessage } from '@/shared/components/intl'
import { LinkBase } from '@/shared/components/primitives/link-base'
import { Text } from '@/shared/components/ui/text'

import { FooterCopyright } from './footer-copyright'

export const Footer = () => {
  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="container-xl flex flex-col gap-8 py-10 md:py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="flex flex-col gap-4 md:col-span-7 lg:col-span-8">
            <Logo className="self-start" />
            <Text variant="body5" className="max-w-sm text-muted-foreground">
              <FormattedMessage
                id="footer.tagline"
                defaultMessage="Keep track of your money: import a bank statement and see where it goes."
              />
            </Text>
          </div>

          <div className="flex flex-col gap-3 md:col-span-5 lg:col-span-4">
            <Text as="h2" variant="body5" weight="semibold" className="text-foreground">
              <FormattedMessage id="footer.legal" defaultMessage="Legal" />
            </Text>
            <ul className="flex flex-col gap-1">
              <li>
                <LinkBase
                  href="/terms-and-conditions"
                  className="min-h-11 items-center justify-start rounded-theme-md text-muted-foreground transition-colors hover:text-foreground hover:underline focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring md:min-h-8"
                >
                  <Text as="span" variant="body5" weight="medium">
                    <FormattedMessage id="footer.terms" defaultMessage="Terms and Conditions" />
                  </Text>
                </LinkBase>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-1 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <Text variant="body5" className="text-muted-foreground">
            <FooterCopyright />
          </Text>
          {/* The one place a guest can change the language */}
          <SwitchLanguage />
        </div>
      </div>
    </footer>
  )
}
