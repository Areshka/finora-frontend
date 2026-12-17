'use client'

import { usePathname } from 'next/navigation'
import { useIntl } from 'react-intl'

import { delocalizePath } from '@/shared/services/intl/localize-path'
import { usePageLocale } from '@/shared/services/intl/use-page-locale'

import { Select, SelectContent, SelectItem, SelectTrigger } from '@/shared/components/ui/select'

export const SwitchLanguage = () => {
  const currentPathname = usePathname()
  const currentLocale = usePageLocale()
  const intl = useIntl()

  const handleChange = (newLocale: string) => {
    const path = delocalizePath(currentPathname)

    // The prefix makes the middleware remember the choice; it then drops the default one.
    // A full load, so that nothing of the previous language stays in the router's cache
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- see above
    window.location.assign(`/${newLocale}${path === '/' ? '' : path}${window.location.search}`)
  }

  const options = [
    {
      label: intl.formatMessage({ id: 'language.ukrainian', defaultMessage: 'Ukrainian' }),
      value: 'uk',
    },
    {
      label: intl.formatMessage({ id: 'language.english', defaultMessage: 'English' }),
      value: 'en',
    },
  ]

  return (
    <Select onValueChange={handleChange} key={currentLocale} value={currentLocale}>
      {/* A combobox takes no name from its content, so without this the button has none */}
      <SelectTrigger
        aria-label={intl.formatMessage({ id: 'language.select', defaultMessage: 'Language' })}
        className="w-auto"
      >
        {options.find((o) => o.value === currentLocale)?.label}
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem value={option.value} key={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
