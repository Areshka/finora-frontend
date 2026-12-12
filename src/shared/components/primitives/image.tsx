import NextImage, { type ImageProps as NextImageProps } from 'next/image'
import React from 'react'

export interface ImageProps extends Omit<
  NextImageProps,
  'src' | 'alt' | 'width' | 'height' | 'style' | 'objectFit' | 'fill'
> {
  src: NextImageProps['src']
  alt: string
  width?: number | `${number}`
  height?: number | `${number}`
  style?: React.CSSProperties
  resizeMode?: React.CSSProperties['objectFit']
  fill?: boolean
}

export const Image = ({
  ref,
  src,
  alt = '',
  width,
  height,
  style,
  resizeMode,
  fill,
  ...rest
}: ImageProps & {
  ref?: React.RefObject<React.ComponentRef<typeof NextImage>>
}) => (
  <NextImage
    ref={ref}
    src={src}
    alt={alt}
    {...(fill ? { fill: true } : { width, height })}
    style={{ ...style, objectFit: resizeMode }}

    {...rest}
  />
)

Image.displayName = 'Image'
export default Image
