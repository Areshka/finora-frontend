'use client'

import { LucideIcon, Star } from 'lucide-react'
import { useState } from 'react'

import { cn } from '@/shared/lib/utils'

const sizeMap = {
  sm: 'w-4 h-4',
  md: 'w-6 h-6',
  lg: 'w-8 h-8',
} as const

export const Rating = ({
  value = 0,
  maxStars = 5,
  isReadOnly = false,
  size = 'md',
  icon: Icon = Star,
  onChange,
  testID,
}: {
  value?: number
  maxStars?: number
  isReadOnly?: boolean
  size?: 'sm' | 'md' | 'lg'
  icon?: LucideIcon
  onChange?: (rating: number) => void
  testID?: string
}) => {
  const [rating, setRating] = useState(value)
  const [hover, setHover] = useState(0)

  const handleClick = (index: number) => {
    if (!isReadOnly) {
      setRating(index)
      if (onChange) onChange(index)
    }
  }
  return (
    <div
      className="flex gap-1"
      onMouseLeave={() => !isReadOnly && setHover(0)}
      data-testid={testID}
    >
      {[...Array(maxStars)].map((_, index) => {
        const starValue = index + 1
        let fillPercentage = 0

        if (rating >= starValue || hover >= starValue) {
          fillPercentage = 100
        } else if (rating > index) {
          fillPercentage = (rating - index) * 100
        }

        return (
          <div key={index} className={cn('relative', sizeMap[size])}>
            <Icon className={cn(sizeMap[size], 'fill-border stroke-border')} fill="none" />
            <div
              className="absolute top-0 inset-s-0 h-full"
              style={{ width: `${fillPercentage}%`, overflow: 'hidden' }}
            >
              <Icon
                className={cn(sizeMap[size], 'fill-secondary stroke-secondary')}
                aria-hidden="true"
              />
            </div>
            {!isReadOnly && (
              <button
                type="button"
                className="absolute inset-0 cursor-pointer"
                onMouseEnter={() => setHover(starValue)}
                onClick={() => handleClick(starValue)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    handleClick(starValue)
                  }
                }}
                tabIndex={0}
                aria-label={`Rate ${starValue} out of ${maxStars}`}
                data-testid={testID ? `${testID}-star-${starValue}` : undefined}
              />
            )}
          </div>
        )
      })}{' '}
    </div>
  )
}
