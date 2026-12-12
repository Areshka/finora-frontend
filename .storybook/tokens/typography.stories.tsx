import { CSSProperties } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import defaultTheme from 'tailwindcss/defaultTheme'
import { config } from '../../src/shared/styles/config'

import { deepMergeObjects } from '@/shared/lib/deep-merge-objects'

const fullConfigFontFamily = config.tailwind.config.theme.fontFamily ?? {}

const fullConfig = deepMergeObjects(defaultTheme, config.tailwind.config.theme.extend ?? {})

const meta: Meta<{
  children: string
  key: keyof CSSProperties
  property: {
    name: string
    value: string
  }[]
}> = {
  title: 'Design Tokens/Typography',
  argTypes: {},
  args: {
    children: 'Typeface',
  },
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/O5D29qa1ElalOA8LPYBGhS/Design-System-Codica?node-id=6954-11532&m=dev',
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
            Property
          </th>
          <th scope="col" className="px-6 py-3">
            <span className="sr-only">Preview</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {args.property.map(({ name, value }) => {
          const style = window.getComputedStyle(document.body)
          const variable = /var\(([^)]+)\)/.exec(value)?.[1] ?? ''
          const resolved = style.getPropertyValue(variable)
          const resolvedValue = resolved ? value.replace(/var\(--(.*?)\)/, resolved) : value

          return (
            <tr key={name} className="border-b bg-card">
              <td className="px-6 py-4">{name}</td>
              <td className="hidden px-6 py-4 sm:table-cell">{resolvedValue}</td>
              <td className="px-6 py-4 leading-tight">
                <p className="line-clamp-1" style={{ [args.key]: value }}>
                  {args.children}
                </p>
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

export const FontFamily: Story = {
  args: {
    key: 'fontFamily',
    property: Object.keys(fullConfigFontFamily).map((name) => {
      const value = fullConfigFontFamily[name as keyof typeof fullConfigFontFamily]
      const stringValue = Array.isArray(value) ? value.join(', ') : value
      const style = window.getComputedStyle(document.body)
      const variable = /var\(([^)]+)\)/.exec(stringValue)?.[1] ?? ''
      const cssValue = style.getPropertyValue(variable).trim() || stringValue

      return {
        name,
        value: cssValue,
      }
    }),
  },
}
export const FontSize: Story = {
  args: {
    key: 'fontSize',
    property: Object.keys(fullConfig.fontSize).map((name) => {
      const value = fullConfig.fontSize[name as keyof typeof fullConfig.fontSize]
      const fontSize = Array.isArray(value) ? value[0] : value
      return {
        name,
        value: typeof fontSize === 'string' ? fontSize : String(fontSize),
      }
    }),
  },
}
export const FontWeight: Story = {
  args: {
    key: 'fontWeight',
    property: Object.keys(fullConfig.fontWeight).map((name) => {
      const value = fullConfig.fontWeight[name as keyof typeof fullConfig.fontWeight]
      return {
        name,
        value: Array.isArray(value) ? value.join(', ') : value,
      }
    }),
  },
}
