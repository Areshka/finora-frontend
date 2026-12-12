'use client'

import { useCurrentLocale } from 'next-i18n-router/client'
import { usePathname, useRouter } from 'next/navigation'
import { useIntl } from 'react-intl'

import { i18nConfig } from '@/shared/services/intl'

import { Select, SelectContent, SelectItem, SelectTrigger } from '@/shared/components/ui/select'

export const SwitchLanguage = () => {
  const router = useRouter()
  const currentPathname = usePathname()
  const currentLocale = useCurrentLocale(i18nConfig)
  const intl = useIntl()

  const handleChange = (newLocale: string) => {
    // set cookie for next-i18n-router

    const days = 30
    const date = new Date()
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000)
    const expires = date.toUTCString()
    document.cookie = `NEXT_LOCALE=${newLocale};expires=${expires};path=/`

    if (currentLocale === i18nConfig.defaultLocale && !i18nConfig.prefixDefault) {
      router.push(`/${newLocale}${currentPathname}`)
    } else {
      const newPath = currentPathname.replace(`/${currentLocale}`, `${newLocale}`)
      router.push(`/${newPath}`)
    }

    router.refresh()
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
      <SelectTrigger className="w-auto">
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
