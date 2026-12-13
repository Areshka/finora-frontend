'use client'

import { Control, FieldPathByValue, FieldValues } from 'react-hook-form'
import { useIntl } from 'react-intl'

import { Box } from '@/shared/components/primitives/box'
import { Checkbox } from '@/shared/components/ui/checkbox'
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shared/components/ui/form'
import { Link } from '@/shared/components/ui/link'

interface TermsFieldProps<TValues extends FieldValues> {
  control: Control<TValues>
  name: FieldPathByValue<TValues, boolean>
}

/** The consent that every new account needs. */
export const TermsField = <TValues extends FieldValues>({
  control,
  name,
}: TermsFieldProps<TValues>) => {
  const intl = useIntl()

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <Box className="flex flex-row items-center gap-1">
            <FormControl>
              <Checkbox checked={field.value} onCheckedChange={field.onChange} />
            </FormControl>
            <FormLabel className="flex items-center gap-1">
              {intl.formatMessage({ id: 'auth.agreeTo', defaultMessage: 'I agree to the' })}
              {/* A new tab, so the filled form is not lost */}
              <Link href="/terms-and-conditions" target="_blank" variant="body5" weight="medium">
                {' '}
                {intl.formatMessage({ id: 'auth.terms', defaultMessage: 'Terms and Conditions' })}
              </Link>
            </FormLabel>
          </Box>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
