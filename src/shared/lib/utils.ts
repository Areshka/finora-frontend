import { type ClassValue, clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'
import defaultTheme from 'tailwindcss/defaultTheme'

import { config } from '@/shared/styles/config'

import { deepMergeObjects } from './deep-merge-objects'

const fullConfig = deepMergeObjects(defaultTheme, config.tailwind?.config?.theme?.extend ?? {})

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': Object.keys(fullConfig.fontSize).map((size) => `text-${size}`),
      rounded: Object.keys(fullConfig.borderRadius).map((size) => `rounded-${size}`),
      'text-color': [
        ...Object.keys(fullConfig.colors).flatMap((color) => {
          const colorValue = fullConfig.colors[color as keyof typeof fullConfig.colors]
          if (typeof colorValue === 'object') {
            return Object.keys(colorValue).map((shade) => `text-${color}-${shade}`)
          }
          return [`text-${color}`]
        }),
      ],
      'bg-color': [
        ...Object.keys(fullConfig.colors).flatMap((color) => {
          const colorValue = fullConfig.colors[color as keyof typeof fullConfig.colors]
          if (typeof colorValue === 'object') {
            return Object.keys(colorValue).map((shade) => `bg-${color}-${shade}`)
          }
          return [`bg-${color}`]
        }),
      ],
    },
  },
})

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs))
