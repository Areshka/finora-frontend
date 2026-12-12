'use client'

import * as React from 'react'
import {
  Controller,
  ControllerProps,
  FieldPath,
  FieldValues,
  FormProvider,
  useFormContext,
} from 'react-hook-form'

import { Box, BoxProps } from '@/shared/components/primitives/box'
import { Slot } from '@/shared/components/primitives/slot'
import { TextBase, TextBaseProps } from '@/shared/components/primitives/text-base'
import { HelperText, HelperTextProps } from '@/shared/components/ui/helper-text'
import { Label, LabelProps } from '@/shared/components/ui/label'
import { cn } from '@/shared/lib/utils'
import { useTranslateValidation } from '@/shared/services/intl/validation-messages'

const Form = FormProvider

interface FormContainerProps extends BoxProps {
  onSubmit: () => void
}

const FormSubmitContext = React.createContext<FormContainerProps>({} as FormContainerProps)

const FormContainer = ({
  ref,
  className,
  onSubmit,
  ...props
}: FormContainerProps & {
  ref?: React.RefObject<React.ComponentRef<typeof Box>>
}) => {
  return (
    <FormSubmitContext.Provider value={{ onSubmit }}>
      <Box
        as="form"
        ref={ref}
        onSubmit={(e) => {
          e.preventDefault()
          onSubmit()
        }}
        className={cn('flex flex-col', className)}
        {...props}
      />
    </FormSubmitContext.Provider>
  )
}
FormContainer.displayName = 'FormContainer'

const FormSubmitTrigger = ({
  ref,
  ...props
}: React.ComponentPropsWithoutRef<typeof Slot> & {
  ref?: React.RefObject<React.ComponentRef<typeof Slot>>
}) => {
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-expect-error: Slot
  return <Slot ref={ref} type="submit" {...props} />
}

FormSubmitTrigger.displayName = 'FormSubmitTrigger'

interface FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> {
  name: TName
}

const FormFieldContext = React.createContext<FormFieldContextValue>({} as FormFieldContextValue)

const FormField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  ...props
}: ControllerProps<TFieldValues, TName>) => {
  return (
    <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormFieldContext.Provider>
  )
}

const useFormField = () => {
  const fieldContext = React.useContext(FormFieldContext)
  const itemContext = React.useContext(FormItemContext)
  const { getFieldState, formState, setFocus } = useFormContext()

  const fieldState = getFieldState(fieldContext.name, formState)

  if (!fieldContext) {
    throw new Error('useFormField should be used within <FormField>')
  }

  const { id } = itemContext

  return {
    id,
    name: fieldContext.name,
    formItemId: `${id}-form-item`,
    formDescriptionId: `${id}-form-item-description`,
    formMessageId: `${id}-form-item-message`,
    setFocus,
    ...fieldState,
  }
}

interface FormItemContextValue {
  id: string
}

const FormItemContext = React.createContext<FormItemContextValue>({} as FormItemContextValue)

const FormItem = ({
  ref,
  className,
  ...props
}: BoxProps & {
  ref?: React.RefObject<React.ComponentRef<typeof Box>>
}) => {
  const id = React.useId()

  return (
    <FormItemContext.Provider value={{ id }}>
      <Box ref={ref} className={cn('flex flex-col gap-2', className)} {...props} />
    </FormItemContext.Provider>
  )
}
FormItem.displayName = 'FormItem'

const FormLabel = ({
  ref,
  className,
  required,
  children,
  ...props
}: LabelProps & {
  required?: boolean
  ref?: React.RefObject<React.ComponentRef<typeof Label>>
}) => {
  const { error, formItemId, setFocus, name } = useFormField()

  return (
    <Label
      ref={ref}
      className={cn(error && 'text-destructive', className)}
      onClick={() => setFocus(name, { shouldSelect: true })}
      htmlFor={formItemId}
      {...props}
    >
      {required ? <TextBase className="text-destructive me-1">*</TextBase> : null}
      {children}
    </Label>
  )
}
FormLabel.displayName = 'FormLabel'

const FormControl = ({
  ref,
  ...props
}: React.ComponentPropsWithoutRef<typeof Slot> & {
  ref?: React.RefObject<React.ComponentRef<typeof Slot>>
}) => {
  const { error, formItemId, formDescriptionId, formMessageId } = useFormField()

  return (
    <Slot
      ref={ref}
      id={formItemId}
      aria-describedby={!error ? `${formDescriptionId}` : `${formDescriptionId} ${formMessageId}`}
      aria-invalid={!!error}
      aria-labelledby={formItemId}
      {...props}
    />
  )
}
FormControl.displayName = 'FormControl'

const FormDescription = ({
  ref,
  className,
  children,
  ...props
}: HelperTextProps & {
  ref?: React.RefObject<React.ComponentRef<typeof HelperText>>
}) => {
  const { formDescriptionId } = useFormField()

  return (
    <HelperText ref={ref} id={formDescriptionId} className={className} {...props}>
      {children}
    </HelperText>
  )
}
FormDescription.displayName = 'FormDescription'

const FormMessage = ({
  ref,
  className,
  children,
  ...props
}: TextBaseProps & {
  ref?: React.RefObject<React.ComponentRef<typeof TextBase>>
}) => {
  const { error, formMessageId } = useFormField()
  const translate = useTranslateValidation()
  const body = error ? translate(String(error?.message)) : children

  if (!body) {
    return null
  }

  return (
    <TextBase
      ref={ref}
      id={formMessageId}
      className={cn('text-body5-medium text-error-foreground', className)}
      {...props}
    >
      {body}
    </TextBase>
  )
}
FormMessage.displayName = 'FormMessage'

export {
  Form,
  FormContainer,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormSubmitTrigger,
  useFormField,
}
