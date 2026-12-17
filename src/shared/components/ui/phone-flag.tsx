import { Phone } from 'lucide-react'
import { useEffect, useState } from 'react'
import type * as RPNInput from 'react-phone-number-input'

import { Icon } from '@/shared/components/primitives/icon'

type Flags = (typeof import('react-phone-number-input/flags'))['default']

let loadedFlags: Flags | undefined

/** The pictures of every country are heavy, so they come only once a flag has to be drawn. */
export const PhoneFlag = ({ country, countryName }: RPNInput.FlagProps) => {
  const [flags, setFlags] = useState(loadedFlags)

  useEffect(() => {
    if (flags || !country) return

    void import('react-phone-number-input/flags').then((module) => {
      loadedFlags = module.default
      setFlags(module.default)
    })
  }, [flags, country])

  const Flag = flags?.[country]

  return (
    <span className="flex h-4 w-6 overflow-hidden rounded-xs">
      {Flag ? <Flag title={countryName} /> : null}
      {country ? null : <Icon as={Phone} size={16} aria-hidden="true" />}
    </span>
  )
}
