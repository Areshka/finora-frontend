import {
  CodeOrSourceMdx,
  Controls,
  Description,
  DocsContainer,
  Primary,
  Stories,
  Subtitle,
  Title,
} from '@storybook/addon-docs/blocks'
import type { Preview } from '@storybook/nextjs'
import { DirectionProvider } from '@radix-ui/react-direction'
import { IntlProvider } from 'react-intl'

import { Toaster } from '@/shared/components/ui/toaster'
import { bodyFont, headingFont } from '../src/shared/fonts/fonts'

import '../app/globals.css'

const preview = {
  parameters: {
    nextjs: {
      appDirectory: true,
    },
    viewport: {
      defaultViewport: 'responsive',
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
    options: {
      storySort: {
        order: [
          'Docs',
          [
            'Introduction',
            'Developer Kit',
            'Development Guide',
            [
              'Introduction',
              'Programming Approaches',
              'Style Guides',
              ['Introduction', 'Javascript', 'Typescript', 'React'],
              'Project Structure FSD',
              'Form Handling',
            ],
            'Design System',
            ['Design System Template', 'Responsive Design', 'Sync Design Tokens', 'Design to Code'],
            'Nextjs',
            ['Setup Nextjs Project'],
            'React Native',
            [
              'React Native & Expo',
              'Environment Setup',
              'Differences with Web development',
              'Environment variables in Expo',
              'EAS Overview',
            ],
          ],
          'Design Tokens',
          'UI',
          'Common',
          'Services',
          'Features',
          'Layouts',
          'Pages',
        ],
      },
    },
    docs: {
      components: {
        code: (props: any) => <CodeOrSourceMdx dark {...props} />,
      },
      source: {
        dark: true,
        format: false,
        type: 'code',
      },
      container: ({ children, context }: { children: React.ReactNode; context: any }) => {
        return <DocsContainer context={context}>{children}</DocsContainer>
      },
      page: () => {
        return (
          <>
            <Title />
            <Subtitle />
            <Description />
            <Primary />
            <Controls />

            <Stories />
          </>
        )
      },
    },
  },
} satisfies Preview

export const globalTypes = {
  direction: {
    name: 'Text Direction',
    description: 'Direction of text layout',
    defaultValue: 'ltr',
    toolbar: {
      icon: 'transfer',
      items: [
        { value: 'ltr', title: 'LTR (Left to Right)' },
        { value: 'rtl', title: 'RTL (Right to Left)' },
      ],
    },
  },
}

export const decorators = [
  (Story: any, context: any) => {
    const dir = context.globals.direction

    document.documentElement.setAttribute('dir', dir)

    return (
      <IntlProvider locale="en" onError={() => undefined}>
        <style>
          {`
            :root {
              --font-family-heading: ${headingFont.style.fontFamily};
              --font-family-body: ${bodyFont.style.fontFamily};
            }
          `}
        </style>
        <DirectionProvider dir={dir}>
          <Story />
        </DirectionProvider>
        <Toaster />
      </IntlProvider>
    )
  },
]

export default preview
