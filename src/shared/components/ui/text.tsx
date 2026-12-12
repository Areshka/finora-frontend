import { VariantProps, cva } from 'class-variance-authority'
import * as React from 'react'

import { TextBase } from '@/shared/components/primitives/text-base'
import { cn } from '@/shared/lib/utils'

const textVariants = cva('', {
  variants: {
    variant: {
      h1: 'font-heading text-h1-normal-mobile md:text-h1-normal',
      h2: 'font-heading text-h2-normal-mobile md:text-h2-normal',
      h3: 'font-heading text-h3-normal-mobile md:text-h3-normal',
      h4: 'font-heading text-h4-normal-mobile md:text-h4-normal',
      h5: 'font-heading text-h5-normal-mobile md:text-h5-normal',
      body1: 'font-body text-body1-normal-mobile md:text-body1-normal',
      body2: 'font-body text-body2-normal-mobile md:text-body2-normal',
      body3: 'font-body text-body3-normal-mobile md:text-body3-normal',
      body4: 'font-body text-body4-normal-mobile md:text-body4-normal',
      body5: 'font-body text-body5-normal-mobile md:text-body5-normal',
      body6: 'font-body text-body6-normal-mobile md:text-body6-normal',
    },
    weight: {
      normal: '',
      medium: '',
      semibold: '',
      bold: '',
    },
  },
  compoundVariants: [
    { variant: 'h1', weight: 'medium', class: 'text-h1-medium-mobile md:text-h1-medium' },
    { variant: 'h1', weight: 'semibold', class: 'text-h1-semibold-mobile md:text-h1-semibold' },
    { variant: 'h1', weight: 'bold', class: 'text-h1-bold-mobile md:text-h1-bold' },
    { variant: 'h2', weight: 'medium', class: 'text-h2-medium-mobile md:text-h2-medium' },
    { variant: 'h2', weight: 'semibold', class: 'text-h2-semibold-mobile md:text-h2-semibold' },
    { variant: 'h2', weight: 'bold', class: 'text-h2-bold-mobile md:text-h2-bold' },
    { variant: 'h3', weight: 'medium', class: 'text-h3-medium-mobile md:text-h3-medium' },
    { variant: 'h3', weight: 'semibold', class: 'text-h3-semibold-mobile md:text-h3-semibold' },
    { variant: 'h3', weight: 'bold', class: 'text-h3-bold-mobile md:text-h3-bold' },
    { variant: 'h4', weight: 'medium', class: 'text-h4-medium-mobile md:text-h4-medium' },
    { variant: 'h4', weight: 'semibold', class: 'text-h4-semibold-mobile md:text-h4-semibold' },
    { variant: 'h4', weight: 'bold', class: 'text-h4-bold-mobile md:text-h4-bold' },
    { variant: 'h5', weight: 'medium', class: 'text-h5-medium-mobile md:text-h5-medium' },
    { variant: 'h5', weight: 'semibold', class: 'text-h5-semibold-mobile md:text-h5-semibold' },
    { variant: 'h5', weight: 'bold', class: 'text-h5-bold-mobile md:text-h5-bold' },
    { variant: 'body1', weight: 'medium', class: 'text-body1-medium-mobile md:text-body1-medium' },
    {
      variant: 'body1',
      weight: 'semibold',
      class: 'text-body1-semibold-mobile md:text-body1-semibold',
    },
    { variant: 'body1', weight: 'bold', class: 'text-body1-bold-mobile md:text-body1-bold' },
    { variant: 'body2', weight: 'medium', class: 'text-body2-medium-mobile md:text-body2-medium' },
    {
      variant: 'body2',
      weight: 'semibold',
      class: 'text-body2-semibold-mobile md:text-body2-semibold',
    },
    { variant: 'body2', weight: 'bold', class: 'text-body2-bold-mobile md:text-body2-bold' },
    { variant: 'body3', weight: 'medium', class: 'text-body3-medium-mobile md:text-body3-medium' },
    {
      variant: 'body3',
      weight: 'semibold',
      class: 'text-body3-semibold-mobile md:text-body3-semibold',
    },
    { variant: 'body3', weight: 'bold', class: 'text-body3-bold-mobile md:text-body3-bold' },
    { variant: 'body4', weight: 'medium', class: 'text-body4-medium-mobile md:text-body4-medium' },
    {
      variant: 'body4',
      weight: 'semibold',
      class: 'text-body4-semibold-mobile md:text-body4-semibold',
    },
    { variant: 'body4', weight: 'bold', class: 'text-body4-bold-mobile md:text-body4-bold' },
    { variant: 'body5', weight: 'medium', class: 'text-body5-medium-mobile md:text-body5-medium' },
    {
      variant: 'body5',
      weight: 'semibold',
      class: 'text-body5-semibold-mobile md:text-body5-semibold',
    },
    { variant: 'body5', weight: 'bold', class: 'text-body5-bold-mobile md:text-body5-bold' },
    { variant: 'body6', weight: 'medium', class: 'text-body6-medium-mobile md:text-body6-medium' },
    {
      variant: 'body6',
      weight: 'semibold',
      class: 'text-body6-semibold-mobile md:text-body6-semibold',
    },
    { variant: 'body6', weight: 'bold', class: 'text-body6-bold-mobile md:text-body6-bold' },
  ],
  defaultVariants: {
    variant: 'body4',
    weight: 'normal',
  },
})

type VariantsType = NonNullable<VariantProps<typeof textVariants>['variant']>

type TextHTMLElements = keyof Pick<
  React.JSX.IntrinsicElements,
  | 'a'
  | 'abbr'
  | 'address'
  | 'b'
  | 'bdi'
  | 'bdo'
  | 'blockquote'
  | 'cite'
  | 'code'
  | 'del'
  | 'dfn'
  | 'em'
  | 'figcaption'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'i'
  | 'ins'
  | 'kbd'
  | 'label'
  | 'legend'
  | 'li'
  | 'mark'
  | 'p'
  | 'pre'
  | 'q'
  | 's'
  | 'samp'
  | 'small'
  | 'span'
  | 'strong'
  | 'sub'
  | 'sup'
  | 'time'
  | 'u'
>

const variantToTagMap: Record<VariantsType, TextHTMLElements> = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  h5: 'h5',
  body1: 'p',
  body2: 'p',
  body3: 'p',
  body4: 'p',
  body5: 'p',
  body6: 'p',
}

export type TextProps = {
  variant?: VariantsType
  weight?: 'normal' | 'medium' | 'semibold' | 'bold'
  className?: string
  children: React.ReactNode
  asChild?: boolean
  as?: TextHTMLElements
} & Omit<React.ComponentProps<typeof TextBase>, 'className' | 'as'>

export const Text = ({
  variant = 'body4',
  weight = 'normal',
  className,
  asChild,
  as,
  ...props
}: TextProps) => {
  const defaultTag = as ?? variantToTagMap[variant]

  return (
    <TextBase
      className={cn(textVariants({ variant, weight }), className)}
      asChild={asChild}
      as={defaultTag}
      {...props}
    />
  )
}
