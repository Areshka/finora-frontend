import { cn } from '@/shared/lib/utils'

export interface DonutSlice {
  key: string
  /** Percent of the whole, above zero. */
  share: number
  /** What the slice says when pointed at. */
  title: string
  className: string
}

/** A gap between the slices, in percent of the ring. */
const GAP = 0.6

/** The shares of the month's expenses as a ring, with the whole in its middle. */
export const CategoryDonut = ({
  slices,
  label,
  value,
}: {
  slices: DonutSlice[]
  label: React.ReactNode
  value: string
}) => {
  let before = 0

  return (
    <div className="relative mx-auto size-56 max-w-full" data-testid="donut">
      <svg viewBox="0 0 42 42" className="size-full -rotate-90" role="presentation">
        {slices.map(({ key, share, title, className }) => {
          const offset = before
          before += share
          const length = slices.length > 1 ? Math.max(share - GAP, 0.3) : share

          return (
            <circle
              key={key}
              cx="21"
              cy="21"
              r="17"
              fill="none"
              strokeWidth="6"
              pathLength={100}
              strokeDasharray={`${length} ${100 - length}`}
              strokeDashoffset={-offset}
              className={cn('transition-opacity hover:opacity-75', className)}
            >
              <title>{title}</title>
            </circle>
          )
        })}
      </svg>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
        <span className="text-body5-medium text-muted-foreground">{label}</span>
        <span className="text-body3-semibold wrap-anywhere tabular-nums">{value}</span>
      </div>
    </div>
  )
}
