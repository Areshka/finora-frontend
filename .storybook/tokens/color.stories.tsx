import type { Meta, StoryObj } from '@storybook/react'
import defaultTheme from 'tailwindcss/defaultTheme'

import { hexToHSL, oklchToHex } from './util'
import { config } from '../../src/shared/styles/config'
import { deepMergeObjects } from '@/shared/lib/deep-merge-objects'

const meta: Meta<{
  swatch: {
    name: string
    colors: Record<string, string>
  }[]
}> = {
  title: 'Design Tokens/Color',
  argTypes: {},
  render: (args) => (
    <table className="w-full table-auto text-left text-sm text-foreground rtl:text-right">
      <thead className="text-xs bg-muted uppercase">
        <tr>
          <th scope="col" className="px-6 py-3">
            Name
          </th>
          <th scope="col" className="px-6 py-3">
            <span className="sr-only">Swatch</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {args.swatch.map(({ name, colors }) => (
          <tr key={name} className="border-b bg-card">
            <td className="px-6 py-4">{name}</td>
            <td className="px-6 py-4">
              <div className="flex overflow-x-clip rounded-md border shadow-xs">
                {Object.entries(colors).map(([name, value], idx) => {
                  const isHex = value.startsWith('#')
                  const isOklch = value.startsWith('oklch')
                  const style = window.getComputedStyle(document.body)
                  const variable = /var\(([^)]+)\)/.exec(value)?.[1] ?? ''

                  let colorHSL = 'N/A'
                  let colorHex = 'N/A'

                  if (isHex) {
                    colorHSL = hexToHSL(value)
                    colorHex = value
                  } else if (isOklch) {
                    // Convert OKLCH to Hex and HSL
                    try {
                      colorHex = oklchToHex(value)
                      colorHSL = hexToHSL(colorHex)
                    } catch (e) {
                      console.error('Error converting OKLCH:', e)
                    }
                  } else if (variable) {
                    const cssValue = style.getPropertyValue(variable).trim()
                    if (cssValue?.startsWith('#')) {
                      colorHex = cssValue
                      colorHSL = hexToHSL(cssValue)
                    }
                  }

                  return (
                    <div key={idx} className="flex w-full flex-col pb-2">
                      <div className="h-16 w-full" style={{ backgroundColor: value }}></div>
                      <p className="text-center font-semibold">{name}</p>
                      <p className="text-xs text-center opacity-70">{variable}</p>
                      <p className="text-xs text-center">{colorHex}</p>
                      <p className="text-xs text-center">{colorHSL}</p>
                    </div>
                  )
                })}
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  ),
}

export default meta

const colorsConfig = deepMergeObjects(
  defaultTheme.colors(),
  config.tailwind.config.theme.extend.colors ?? {},
)

type ColorKey = keyof typeof colorsConfig

type Story = StoryObj<typeof meta>

const functionalSwatch = [
  'foreground',
  'background',
  'primary',
  'secondary',
  'card',
  'accent',
  'muted',
  'popover',
  'destructive',
  'input',
  'border',
  'ring-3',
  'outline',
  'outline-hover',
  'outline-pressed',
] as unknown as ColorKey[]

export const Theme: Story = {
  args: {
    swatch: Object.entries(colorsConfig)
      .filter((d) => functionalSwatch.includes(d[0] as ColorKey))
      .sort(
        ([a], [b]) =>
          functionalSwatch.indexOf(a as ColorKey) - functionalSwatch.indexOf(b as ColorKey),
      )
      .map(([name, colors]) => {
        return {
          name,
          colors: typeof colors === 'string' ? { [name]: colors } : colors,
        }
      }),
  },
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/O5D29qa1ElalOA8LPYBGhS/Design-System-Codica?node-id=6954-10975&m=dev',
    },
  },
}
export const Palette: Story = {
  args: {
    swatch: Object.entries(colorsConfig)
      .filter(
        (d) =>
          ![...functionalSwatch, 'inherit', 'current', 'transparent'].includes(
            d[0] as keyof typeof colorsConfig,
          ),
      )
      .map(([name, colors]) => {
        return {
          name,
          colors: typeof colors === 'string' ? { [name]: colors } : colors,
        }
      }),
  },
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/O5D29qa1ElalOA8LPYBGhS/Design-System-Codica?node-id=6954-10975&m=dev',
    },
  },
}
