'use client'

import { Slot } from '@radix-ui/react-slot'
import { cn } from '@/shared/lib/utils'
import * as React from 'react'

const TextClassContext = React.createContext<string | undefined>(undefined)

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

export interface TextBaseProps extends React.HTMLAttributes<HTMLElement> {
  asChild?: boolean
  as?: TextHTMLElements
}

const TextBase = ({
  ref,
  className,
  asChild = false,
  as = 'span',
  ...props
}: TextBaseProps & {
  ref?: React.RefObject<HTMLElement>
}) => {
  if (asChild) {
    return <Slot ref={ref} className={className} {...props} />
  }

  return React.createElement(as, {
    ref,
    className: className,
    ...props,
  })
}

TextBase.displayName = 'TextBase'

export { TextBase, TextClassContext }
