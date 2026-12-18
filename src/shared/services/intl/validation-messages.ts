import { defineMessages, useIntl } from 'react-intl'

const messages = defineMessages({
  required: { id: 'validation.required', defaultMessage: 'Required' },
  email: { id: 'validation.email', defaultMessage: 'Please enter a valid email address' },
  emailDot: { id: 'validation.emailDot', defaultMessage: 'Please enter a valid email address.' },
  emailInvalid: { id: 'validation.emailInvalid', defaultMessage: 'Invalid email address' },
  phone: { id: 'validation.phone', defaultMessage: 'Please enter a valid phone number' },
  phoneInvalid: { id: 'validation.phoneInvalid', defaultMessage: 'Invalid phone number' },
  maxName: { id: 'validation.maxName', defaultMessage: 'Should be 100 characters or less' },
  maxPassword: {
    id: 'validation.maxPassword',
    defaultMessage: 'String must contain at most 50 character(s)',
  },
  terms: { id: 'validation.terms', defaultMessage: 'You must accept terms and conditions' },
  mismatch: { id: 'validation.mismatch', defaultMessage: 'The passwords do not match' },
  code: { id: 'validation.code', defaultMessage: 'Verification code must be 6 characters' },
  minLength: { id: 'validation.minLength', defaultMessage: 'At least 8 characters' },
  number: { id: 'validation.number', defaultMessage: 'At least 1 number' },
  lowercase: { id: 'validation.lowercase', defaultMessage: 'At least 1 lowercase letter' },
  uppercase: { id: 'validation.uppercase', defaultMessage: 'At least 1 uppercase letter' },
  // Messages the API sends
  emailTaken: { id: 'api.emailTaken', defaultMessage: 'This email is already registered' },
  codeInvalid: { id: 'api.codeInvalid', defaultMessage: 'The code is wrong or no longer valid' },
  resetExpired: {
    id: 'api.resetExpired',
    defaultMessage: 'This password reset has expired. Request a new code',
  },
  googleSignUpExpired: {
    id: 'api.googleSignUpExpired',
    defaultMessage: 'This sign-up has expired. Continue with Google again',
  },
  googleUnavailable: {
    id: 'api.googleUnavailable',
    defaultMessage: 'Google sign-in is unavailable. Try again later',
  },
  emailNotSent: {
    id: 'api.emailNotSent',
    defaultMessage: 'Email could not be sent. Please try again later',
  },
  unauthorized: { id: 'api.unauthorized', defaultMessage: 'Unauthorized' },
  wrongCredentials: { id: 'api.wrongCredentials', defaultMessage: 'Wrong email or password' },
  signInPaused: {
    id: 'api.signInPaused',
    defaultMessage: 'Too many wrong passwords. Try again in 15 minutes',
  },
  tooManyCodes: {
    id: 'api.tooManyCodes',
    defaultMessage: 'Too many codes today. Try again tomorrow',
  },
  notAStatement: {
    id: 'api.notAStatement',
    defaultMessage: 'This file is not a PrivatBank statement',
  },
  unreadableRow: {
    id: 'api.unreadableRow',
    defaultMessage: 'A row of the statement could not be read',
  },
  categoryExists: {
    id: 'api.categoryExists',
    defaultMessage: 'This category already exists',
  },
  notTheSame: {
    id: 'api.notTheSame',
    defaultMessage: 'This row is not the same as that operation',
  },
  fileTooLarge: { id: 'api.fileTooLarge', defaultMessage: 'File too large' },
  confirmEmail: { id: 'api.confirmEmail', defaultMessage: 'Confirm your email first' },
  serverError: { id: 'api.serverError', defaultMessage: 'Internal server error' },
  currentPasswordWrong: {
    id: 'api.currentPasswordWrong',
    defaultMessage: 'The current password is wrong',
  },
  currentPasswordRequired: {
    id: 'api.currentPasswordRequired',
    defaultMessage: 'Enter your current password',
  },
  newPasswordSame: {
    id: 'api.newPasswordSame',
    defaultMessage: 'The new password must differ from the current one',
  },
  passwordChanged: {
    id: 'api.passwordChanged',
    defaultMessage: 'The password changed meanwhile. Try again',
  },
  accountChanged: {
    id: 'api.accountChanged',
    defaultMessage: 'The account changed meanwhile. Try again',
  },
  tooManyRequests: {
    id: 'api.tooManyRequests',
    defaultMessage: 'You sent too many requests. Please wait a while then try again',
  },
})

/**
 * Zod schemas and password rules keep their English text. This translates it at render time;
 * text without an entry here (e.g. an API error) is returned unchanged.
 */
export const useTranslateValidation = () => {
  const intl = useIntl()

  return (text: string) => {
    const message = Object.values(messages).find((item) => item.defaultMessage === text)

    return message ? intl.formatMessage(message) : text
  }
}
