'use client'

import { useTheme } from 'next-themes'
import { useSyncExternalStore } from 'react'
import { useIntl } from 'react-intl'

import { FormattedMessage } from '@/shared/components/intl'
import { Box } from '@/shared/components/primitives/box'
import { SwitchLanguage } from '@/shared/components/common/switch-language'
import { Label } from '@/shared/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger } from '@/shared/components/ui/select'
import { Text } from '@/shared/components/ui/text'

const THEMES = ['system', 'light', 'dark'] as const

// The saved theme is known only in the browser; the server renders without it
const subscribe = () => () => undefined
const useIsClient = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )

/** The language and the colour theme of the screen; both apply at once and are remembered. */
export const Preferences = () => {
  const intl = useIntl()
  const { theme, setTheme } = useTheme()
  const isClient = useIsClient()
  const current = isClient && theme ? theme : 'system'

  const labels: Record<(typeof THEMES)[number], string> = {
    system: intl.formatMessage({
      id: 'account.preferences.themeSystem',
      defaultMessage: 'As on the device',
    }),
    light: intl.formatMessage({ id: 'account.preferences.themeLight', defaultMessage: 'Light' }),
    dark: intl.formatMessage({ id: 'account.preferences.themeDark', defaultMessage: 'Dark' }),
  }

  return (
    <Box className="flex min-w-0 flex-col gap-6">
      <Text as="h3" variant="h5" weight="semibold" className="text-foreground">
        <FormattedMessage id="account.preferences.title" defaultMessage="Preferences" />
      </Text>

      <Box className="grid gap-6 md:grid-cols-2">
        <Box className="w-full gap-1.5">
          <Label>
            <FormattedMessage id="account.preferences.language" defaultMessage="Language" />
          </Label>
          <SwitchLanguage />
        </Box>

        <Box className="w-full gap-1.5">
          <Label htmlFor="account-theme">
            <FormattedMessage id="account.preferences.theme" defaultMessage="Theme" />
          </Label>
          <Select value={current} onValueChange={setTheme}>
            <SelectTrigger id="account-theme" className="w-full">
              {labels[current as (typeof THEMES)[number]] ?? labels.system}
            </SelectTrigger>
            <SelectContent>
              {THEMES.map((value) => (
                <SelectItem key={value} value={value}>
                  {labels[value]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Box>
      </Box>
    </Box>
  )
}
