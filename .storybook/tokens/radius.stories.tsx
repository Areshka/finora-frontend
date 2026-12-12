import type { Meta, StoryObj } from '@storybook/react'
import defaultTheme from 'tailwindcss/defaultTheme'

import { config } from '../../src/shared/styles/config'
import { deepMergeObjects } from '@/shared/lib/deep-merge-objects'

const fullConfig = deepMergeObjects(defaultTheme, config?.tailwind.config.theme.extend ?? {})

const meta: Meta<{
  radius: {
    name: string
    value: string
  }[]
}> = {
  title: 'Design Tokens/Radius',
  argTypes: {},
  args: {
    radius: Object.keys(fullConfig.borderRadius).map((name) => {
      const value = fullConfig.borderRadius[name as keyof typeof fullConfig.borderRadius]
      return {
        name,
        value,
      }
    }),
  },
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/O5D29qa1ElalOA8LPYBGhS/Design-System-Codica?node-id=6958-689&m=dev',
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
        {args.radius.map(({ name, value }) => {
          const style = window.getComputedStyle(document.body)
          const variable = /var\(([^)]+)\)/.exec(value)?.[1] ?? ''
          const resolved = style.getPropertyValue(variable)
          const resolvedValue = value.replace(/var\(--(.*?)\)/, resolved)
          return (
            <tr key={name} className="border-b bg-card">
              <td className="px-6 py-4">{name}</td>
              <td className="hidden px-6 py-4 sm:table-cell">{resolvedValue}</td>
              <td className="px-6 py-4">
                <div className="size-20 border-2 bg-background" style={{ borderRadius: value }} />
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
