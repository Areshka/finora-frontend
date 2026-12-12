import { CheckIcon, ChevronsUpDown, Phone } from 'lucide-react'
import * as React from 'react'
import { useIntl } from 'react-intl'
import * as RPNInput from 'react-phone-number-input'
import flags from 'react-phone-number-input/flags'
import enLabels from 'react-phone-number-input/locale/en.json'
import ukLabels from 'react-phone-number-input/locale/ua.json'

import { cn } from '@/shared/lib/utils'

import { Icon } from '@/shared/components/primitives/icon'
import { Button } from './button'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from './command'
import { Input, InputProps } from './input'
import { Popover, PopoverContent, PopoverTrigger } from './popover'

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
      flagComponent={FlagComponent}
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
        <FlagComponent country={selectedCountry} countryName={selectedCountry} />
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
          disabled={isDisabled}
          data-testid={testID ? `${testID}-country` : undefined}
        >
          <FlagComponent country={selectedCountry} countryName={selectedCountry} />
          <Icon
            as={ChevronsUpDown}
            className={cn('-me-2 size-4 opacity-50', isDisabled ? 'hidden' : 'opacity-100')}
          />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-[300px] p-0">
        <Command>
          <CommandInput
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
      </PopoverContent>
    </Popover>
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
      <FlagComponent country={country} countryName={countryName} />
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

const FlagComponent = ({ country, countryName }: RPNInput.FlagProps) => {
  const Flag = flags[country]

  return (
    <span className="flex h-4 w-6 overflow-hidden rounded-xs">
      {Flag ? <Flag title={countryName} /> : <Icon as={Phone} size={16} aria-hidden="true" />}
    </span>
  )
}

export { PhoneInput }
