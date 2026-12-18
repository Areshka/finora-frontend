import { ChevronsUpDown } from 'lucide-react'
import dynamic from 'next/dynamic'
import * as React from 'react'
import { useIntl } from 'react-intl'
import * as RPNInput from 'react-phone-number-input'
import enLabels from 'react-phone-number-input/locale/en.json'
import ukLabels from 'react-phone-number-input/locale/ua.json'

import { cn } from '@/shared/lib/utils'

import { Icon } from '@/shared/components/primitives/icon'
import { Button } from './button'
import { Input, InputProps } from './input'
import { PhoneFlag } from './phone-flag'
import { Popover, PopoverContent, PopoverTrigger } from './popover'

// The list with its search is loaded only once somebody opens it
const CountryList = dynamic(
  () => import('./phone-country-list').then((module) => module.PhoneCountryList),
  { ssr: false },
)

type PhoneInputProps = Omit<React.ComponentProps<'input'>, 'onChange' | 'value' | 'ref' | 'size'> &
  Omit<RPNInput.Props<typeof RPNInput.default>, 'onChange'> & {
    onChange?: (value: RPNInput.Value) => void
    isHideSelectCountry?: boolean
    size?: InputProps['size']
    testID?: string
  }

const PhoneInput = ({
  ref,
  className,
  disabled,
  size = 'md',
  'aria-invalid': ariaInvalid,
  onChange,
  isHideSelectCountry,
  testID,
  ...props
}: PhoneInputProps & {
  ref?: React.Ref<React.ComponentRef<typeof RPNInput.default>>
}) => {
  const { locale } = useIntl()

  return (
    <RPNInput.default
      ref={ref}
      // The library calls Ukrainian `ua`
      labels={locale === 'uk' ? ukLabels : enLabels}
      className={cn('flex', className)}
      flagComponent={PhoneFlag}
      countrySelectComponent={(props) => (
        <CountrySelect
          isDisabled={disabled}
          isError={ariaInvalid}
          size={size}
          isHideSelectCountry={isHideSelectCountry}
          testID={testID}
          {...props}
        />
      )}
      inputComponent={InputComponent}
      smartCaret={false}
      disabled={disabled}
      aria-invalid={ariaInvalid}
      size={size}
      onChange={(value: any) => onChange?.(value || ('' as RPNInput.Value))}
      testID={testID}

      {...props}
    />
  )
}

PhoneInput.displayName = 'PhoneInput'

const InputComponent = ({
  ref,
  className,
  onChange,
  testID,
  ...props
}: InputProps & {
  ref?: React.RefObject<HTMLInputElement>
  onChange?: React.ChangeEventHandler<HTMLInputElement>
  testID?: string
}) => (
  <Input
    ref={ref}
    testID={testID}
    className={cn(
      'ltr:rounded-e-theme-lg ltr:rounded-s-none rtl:rounded-e-none rtl:rounded-s-theme-lg rtl:text-end',
      className,
    )}
    onChangeEvent={onChange}
    {...props}
  />
)
InputComponent.displayName = 'InputComponent'

interface CountryEntry {
  label: string
  value: RPNInput.Country | undefined
}

interface CountrySelectProps {
  isError?: boolean
  isDisabled?: boolean
  value: RPNInput.Country
  options: CountryEntry[]
  size?: InputProps['size']
  onChange: (country: RPNInput.Country) => void
  isHideSelectCountry?: boolean
  testID?: string
}

const CountrySelect = ({
  isError,
  isDisabled,
  value: selectedCountry,
  options: countryList,
  size,
  onChange,
  isHideSelectCountry,
  testID,
}: CountrySelectProps) => {
  const intl = useIntl()
  const triggerClassName = cn(
    size === 'sm' ? 'h-10' : 'h-12',
    'flex gap-1 rounded-e-none rounded-s-theme-lg px-3 border-r-0 focus:z-10',
    isError && 'border-destructive',
  )

  if (isHideSelectCountry) {
    return (
      <div
        className={cn(
          triggerClassName,
          'inline-flex flex-row items-center justify-center border border-input bg-background text-sm',
          isDisabled && 'opacity-50',
        )}
        aria-hidden="true"
      >
        <PhoneFlag country={selectedCountry} countryName={selectedCountry} />
      </div>
    )
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          className={triggerClassName}
          // The button shows only a flag or an icon
          aria-label={intl.formatMessage(
            { id: 'phoneInput.country', defaultMessage: 'Country code: {country}' },
            // With no country chosen the list's own name for that is used
            { country: countryList.find(({ value }) => value === selectedCountry)?.label },
          )}
          disabled={isDisabled}
          data-testid={testID ? `${testID}-country` : undefined}
        >
          <PhoneFlag country={selectedCountry} countryName={selectedCountry} />
          <Icon
            as={ChevronsUpDown}
            className={cn('-me-2 size-4 opacity-50', isDisabled ? 'hidden' : 'opacity-100')}
          />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-[300px] p-0">
        <CountryList
          selectedCountry={selectedCountry}
          countryList={countryList}
          onChange={onChange}
          testID={testID}
        />
      </PopoverContent>
    </Popover>
  )
}

export { PhoneInput }
