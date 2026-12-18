'use client'

import { useIntl } from 'react-intl'

import { TermsField } from '@/entities/auth'

import { Button } from '@/shared/components/ui/button'
import { Form, FormContainer, FormSubmitTrigger } from '@/shared/components/ui/form'

import { useGoogleSignUpForm, UseGoogleSignUpFormProps } from '../model/form'

type GoogleSignUpFormProps = UseGoogleSignUpFormProps & {
  isPending?: boolean
}

export const GoogleSignUpForm = ({
  isPending: isControlledPending,
  ...props
}: GoogleSignUpFormProps) => {
  const intl = useIntl()
  const { form, isPending, handleSubmit } = useGoogleSignUpForm(props)

  return (
    <Form {...form}>
      <FormContainer onSubmit={handleSubmit} className="flex flex-col gap-6">
        <TermsField control={form.control} name="terms" />

        <FormSubmitTrigger>
          <Button
            variant="secondary"
            size="lg"
            disabled={isPending || isControlledPending}
            loading={isPending || isControlledPending}
          >
            {intl.formatMessage({ id: 'auth.createAccount', defaultMessage: 'Create Account' })}
          </Button>
        </FormSubmitTrigger>
      </FormContainer>
    </Form>
  )
}
