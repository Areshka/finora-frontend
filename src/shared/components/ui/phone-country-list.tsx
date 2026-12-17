import { CheckIcon } from 'lucide-react'
import { useIntl } from 'react-intl'
import * as RPNInput from 'react-phone-number-input'

import { Icon } from '@/shared/components/primitives/icon'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from './command'
import { PhoneFlag } from './phone-flag'

interface PhoneCountryListProps {
  selectedCountry: RPNInput.Country
  countryList: { label: string; value: RPNInput.Country | undefined }[]
  onChange: (country: RPNInput.Country) => void
  testID?: string
}

export const PhoneCountryList = ({
  selectedCountry,
  countryList,
  onChange,
  testID,
}: PhoneCountryListProps) => {
  const intl = useIntl()

  return (
    <Command>
      <CommandInput
        // The popover focuses its first field when it opens, and this one arrives after that
        // eslint-disable-next-line jsx-a11y/no-autofocus -- see above
        autoFocus
        placeholder={intl.formatMessage({
          id: 'phone.searchCountry',
          defaultMessage: 'Search country...',
        })}
        data-testid={testID ? `${testID}-country-search` : undefined}
      />
      <CommandList className="max-h-60 md:max-h-72">
        <CommandEmpty>
          {intl.formatMessage({
            id: 'phone.noCountry',
            defaultMessage: 'No country found.',
          })}
        </CommandEmpty>
        <CommandGroup className="max-h-none overflow-visible">
          {countryList.map(({ value, label }) =>
            value ? (
              <CountrySelectOption
                key={value}
                country={value}
                countryName={label}
                selectedCountry={selectedCountry}
                onChange={onChange}
                testID={testID ? `${testID}-country-${value}` : undefined}
              />
            ) : null,
          )}
        </CommandGroup>
      </CommandList>
    </Command>
  )
}

interface CountrySelectOptionProps extends RPNInput.FlagProps {
  selectedCountry: RPNInput.Country
  onChange: (country: RPNInput.Country) => void
  testID?: string
}

const CountrySelectOption = ({
  country,
  countryName,
  selectedCountry,
  onChange,
  testID,
}: CountrySelectOptionProps) => {
  return (
    <CommandItem className="gap-2" onSelect={() => onChange(country)} data-testid={testID}>
      <PhoneFlag country={country} countryName={countryName} />
      <span className="flex-1 text-sm">{countryName}</span>
      <span className="text-foreground/50 text-sm">{`+${RPNInput.getCountryCallingCode(
        country,
      )}`}</span>
      <Icon
        as={CheckIcon}
        className={`ms-auto size-4 ${country === selectedCountry ? 'opacity-100' : 'opacity-0'}`}
      />
    </CommandItem>
  )
}
