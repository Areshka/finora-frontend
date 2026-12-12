'use client'

import { useIntl } from 'react-intl'
import { Check, Eye, EyeOff, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { RefinementCtx } from 'zod'

import { cn } from '@/shared/lib/utils'
import { useTranslateValidation } from '@/shared/services/intl/validation-messages'

import { Icon } from '@/shared/components/primitives/icon'
import { Input, InputProps } from '@/shared/components/ui/input'

export interface PasswordRequirement {
  id: string
  text: string
  validator: (value: string) => boolean
}

export const passwordValidationRules: PasswordRequirement[] = [
  {
    id: 'min-length',
    text: 'At least 8 characters',
    validator: (value) => value.length >= 8,
  },
  {
    id: 'number',
    text: 'At least 1 number',
    validator: (value) => /\d/.test(value),
  },
  {
    id: 'lowercase',
    text: 'At least 1 lowercase letter',
    validator: (value) => /[a-z]/.test(value),
  },
  {
    id: 'uppercase',
    text: 'At least 1 uppercase letter',
    validator: (value) => /[A-Z]/.test(value),
  },
]

export const validatePassword = (value: string, context: RefinementCtx) => {
  passwordValidationRules.forEach((rule) => {
    if (!rule.validator(value)) {
      context.addIssue({
        code: 'custom',
        message: rule.text,
      })
    }
  })
}

type PasswordInputProps = InputProps & {
  isShowHints?: boolean
}

export const PasswordInput = ({
  ref,
  id,
  value,
  disabled,
  isShowHints = true,
  'aria-invalid': ariaInvalid,
  onChange,
  testID,
  ...props
}: PasswordInputProps & {
  ref?: React.Ref<HTMLInputElement>
}) => {
  const intl = useIntl()
  const translate = useTranslateValidation()
  const isControlled = value !== undefined
  const [uncontrolledPassword, setUncontrolledPassword] = useState('')
  const password = isControlled ? String(value ?? '') : uncontrolledPassword
  const [isVisible, setIsVisible] = useState<boolean>(false)
  const strengthId = id ? `${id}-strength` : undefined

  const toggleVisibility = () => setIsVisible((prevState) => !prevState)

  const checkStrength = (password: string) =>
    passwordValidationRules.map((rule) => ({
      met: rule.validator(password),
      text: rule.text,
    }))

  const strength = checkStrength(password)

  const strengthScore = useMemo(() => {
    return strength.filter((req) => req.met).length
  }, [strength])

  const getStrengthColor = (score: number) => {
    if (score === 0) return 'bg-border'
    if (score <= 1) return 'bg-destructive'
    if (score <= 2) return 'bg-orange-500'
    if (score === 3) return 'bg-amber-500'
    return 'bg-success-foreground'
  }

  const showPasswordHints = isShowHints && (ariaInvalid || password)

  return (
    <div>
      <div className="relative">
        <Input
          ref={ref}
          id={id}
          className="pe-9"
          placeholder={intl.formatMessage({ id: 'common.password', defaultMessage: 'Password' })}
          type={isVisible ? 'text' : 'password'}
          value={password}
          disabled={disabled}
          testID={testID}
          onChangeEvent={(e) => {
            const nextValue = e.target.value
            if (!isControlled) {
              setUncontrolledPassword(nextValue)
            }
            onChange?.(nextValue)
          }}
          aria-describedby={strengthId}
          aria-invalid={ariaInvalid}

          {...props}
        />
        <button
          className="absolute inset-y-0 inset-e-0 flex h-full w-9 items-center justify-center rounded-e-theme-lg text-muted-foreground/80 transition-shadow hover:text-foreground focus-visible:border focus-visible:border-ring focus-visible:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
          type="button"
          disabled={disabled}
          onClick={toggleVisibility}
          data-testid={testID ? `${testID}-toggle` : undefined}
          aria-label={
            isVisible
              ? intl.formatMessage({ id: 'password.hide', defaultMessage: 'Hide password' })
              : intl.formatMessage({ id: 'password.show', defaultMessage: 'Show password' })
          }
          aria-pressed={isVisible}
          aria-controls={id}
        >
          {isVisible ? (
            <Icon as={EyeOff} size={16} strokeWidth={1} aria-hidden="true" />
          ) : (
            <Icon as={Eye} size={16} strokeWidth={1} aria-hidden="true" />
          )}
        </button>
      </div>
      {showPasswordHints ? (
        <div
          className={cn('gap-3 mt-3 flex flex-col', disabled && 'opacity-50 cursor-not-allowed')}
        >
          {/* Password strength indicator */}
          <div
            className="h-1 w-full overflow-hidden rounded-full bg-border"
            role="progressbar"
            aria-valuenow={strengthScore}
            aria-valuemin={0}
            aria-valuemax={strength.length}
            aria-label={intl.formatMessage({
              id: 'password.strength',
              defaultMessage: 'Password strength',
            })}
          >
            <div
              className={`h-full ${getStrengthColor(
                strengthScore,
              )} transition-all duration-500 ease-out`}
              style={{ width: `${(strengthScore / 4) * 100}%` }}
            />
          </div>

          {/* Password requirements list */}
          <ul
            className="space-y-1.5"
            aria-label={intl.formatMessage({
              id: 'password.requirements',
              defaultMessage: 'Password requirements',
            })}
          >
            {strength.map((req, index) => (
              <li key={index} className="flex items-center gap-2">
                {req.met ? (
                  <Icon as={Check} size={16} className="text-emerald-500" aria-hidden="true" />
                ) : (
                  <Icon
                    as={X}
                    size={16}
                    className={cn('text-muted-foreground/80', ariaInvalid && 'text-destructive')}
                    aria-hidden="true"
                  />
                )}
                <span className="text-body5-normal text-muted-foreground">
                  {translate(req.text)}
                  <span className="sr-only">
                    {' - '}
                    {req.met
                      ? intl.formatMessage({
                          id: 'password.met',
                          defaultMessage: 'Requirement met',
                        })
                      : intl.formatMessage({
                          id: 'password.notMet',
                          defaultMessage: 'Requirement not met',
                        })}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  )
}

PasswordInput.displayName = 'PasswordInput'
