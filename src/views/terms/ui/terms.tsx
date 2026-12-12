'use client'

import { defineMessages, useIntl } from 'react-intl'

import { Text } from '@/shared/components/ui/text'

// The owner of Finora approves this text; a change to it needs a new date below
const messages = defineMessages({
  title: { id: 'terms.title', defaultMessage: 'Terms and Conditions' },
  updated: { id: 'terms.updated', defaultMessage: 'Version of 12 December 2026' },
  aboutTitle: { id: 'terms.about.title', defaultMessage: 'What Finora is' },
  aboutText: {
    id: 'terms.about.text',
    defaultMessage:
      'Finora is a web app for keeping track of your personal finances. These terms apply when you create an account and use the app. By creating an account you accept them.',
  },
  accountTitle: { id: 'terms.account.title', defaultMessage: 'Your account' },
  accountText: {
    id: 'terms.account.text',
    defaultMessage:
      'Give an email address that is yours, keep your password to yourself and tell us if you think someone else has used your account. You are responsible for what is done through it.',
  },
  dataTitle: { id: 'terms.data.title', defaultMessage: 'What we keep' },
  dataText: {
    id: 'terms.data.text',
    defaultMessage:
      'We keep your email address, your phone number if you give one, a protected form of your password that cannot be read back, and the data you enter into the app. We use it only to run Finora for you. We do not sell it and do not pass it to others, except to the services that host the app and deliver its email, or when the law requires it.',
  },
  emailTitle: { id: 'terms.email.title', defaultMessage: 'Emails and cookies' },
  emailText: {
    id: 'terms.email.text',
    defaultMessage:
      'We send only the emails your account needs, such as confirmation and password recovery codes. The app uses cookies to keep you signed in and to remember your language.',
  },
  adviceTitle: { id: 'terms.advice.title', defaultMessage: 'Not financial advice' },
  adviceText: {
    id: 'terms.advice.text',
    defaultMessage:
      'Finora shows what you have entered. It is not a bank, does not move money and does not give financial, tax or legal advice. Your decisions about money are your own.',
  },
  warrantyTitle: { id: 'terms.warranty.title', defaultMessage: 'Availability and liability' },
  warrantyText: {
    id: 'terms.warranty.text',
    defaultMessage:
      'The app is provided as it is. It may contain errors, be unavailable or lose data, so keep your own copy of anything important. As far as the law allows, we are not liable for losses that come from using it.',
  },
  endingTitle: { id: 'terms.ending.title', defaultMessage: 'Ending and changes' },
  endingText: {
    id: 'terms.ending.text',
    defaultMessage:
      'You may stop using Finora at any time and ask the person who runs this app to delete your account and data. These terms may change; the date above shows the version in force, and we will tell you about important changes.',
  },
})

const SECTIONS = ['about', 'account', 'data', 'email', 'advice', 'warranty', 'ending'] as const

export const Terms = () => {
  const intl = useIntl()

  return (
    <article className="flex flex-col gap-6">
      <header className="flex flex-col gap-2">
        <Text as="h1" variant="h5" weight="bold">
          {intl.formatMessage(messages.title)}
        </Text>
        <Text variant="body5" className="text-muted-foreground">
          {intl.formatMessage(messages.updated)}
        </Text>
      </header>

      {SECTIONS.map((section) => (
        <section key={section} className="flex flex-col gap-2">
          <Text as="h2" variant="body2" weight="semibold">
            {intl.formatMessage(messages[`${section}Title`])}
          </Text>
          <Text variant="body3">{intl.formatMessage(messages[`${section}Text`])}</Text>
        </section>
      ))}
    </article>
  )
}
