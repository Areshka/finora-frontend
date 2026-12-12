import type { Meta, StoryObj } from '@storybook/react'
import defaultTheme from 'tailwindcss/defaultTheme'

import { config } from '../../src/shared/styles/config'

import { deepMergeObjects } from '@/shared/lib/deep-merge-objects'

const fullConfig = deepMergeObjects(defaultTheme, config.tailwind.config.theme.extend ?? {})

const meta: Meta<{
  shadow: {
    name: string
    value: string
  }[]
}> = {
  title: 'Design Tokens/Shadow',
  argTypes: {},
  args: {
    shadow: Object.keys(fullConfig.boxShadow).map((name) => {
      const value = fullConfig.boxShadow[name as keyof typeof fullConfig.boxShadow]
      return {
        name,
        value,
      }
    }),
  },
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/O5D29qa1ElalOA8LPYBGhS/Design-System-Codica?node-id=6958-27&m=dev',
    },
  },
  render: (args) => (
    <table className="w-full table-auto text-left text-sm text-foreground rtl:text-right">
      <thead className="text-xs bg-muted uppercase">
        <tr>
          <th scope="col" className="px-6 py-3">
            Name
          </th>
          <th scope="col" className="hidden px-6 py-3 sm:table-cell">
            Size
          </th>
          <th scope="col" className="px-6 py-3">
            <span className="sr-only">Preview</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {args.shadow.map(({ name, value }) => {
          const style = window.getComputedStyle(document.body)
          const variable = /var\(([^)]+),/.exec(value)?.[1] ?? ''
          const resolved = style.getPropertyValue(variable)
          const resolvedValue = value
            .replace(/var\(--(.*?)\)/, resolved)
            .replace(/,/g, ',\n')
            .replace(/\n\n/g, '\n')
          return (
            <tr key={name} className="border-b bg-card">
              <td className="px-6 py-4">{name}</td>
              <td className="hidden whitespace-pre-line px-6 py-4 sm:table-cell">
                {resolvedValue}
              </td>
              <td className="px-6 py-4">
                <div
                  className="size-20 rounded-xs border bg-background"
                  style={{ boxShadow: value }}
                />
              </td>
            </tr>
          )
        })}
      </tbody>
    </table>
  ),
}

export default meta

type Story = StoryObj<typeof meta>

export const Core: Story = {}
