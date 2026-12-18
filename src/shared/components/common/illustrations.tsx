import type { SVGProps } from 'react'

import { cn } from '@/shared/lib/utils'

type IllustrationProps = Omit<SVGProps<SVGSVGElement>, 'viewBox' | 'children'>

/** Decorative only: every illustration is hidden from assistive technology. */
const base = (className?: string) => cn('shrink-0', className)

/** A stack of coins with a sparkle: money, income. */
export const CoinsIllustration = ({ className, ...props }: IllustrationProps) => (
  <svg viewBox="0 0 160 140" fill="none" aria-hidden="true" className={base(className)} {...props}>
    <ellipse cx="80" cy="122" rx="62" ry="12" className="fill-black/20" />
    <rect x="28" y="92" width="84" height="26" rx="13" className="fill-brand-warm" />
    <rect x="28" y="92" width="84" height="12" rx="6" className="fill-white/35" />
    <rect x="44" y="66" width="84" height="26" rx="13" className="fill-brand-highlight" />
    <rect x="44" y="66" width="84" height="12" rx="6" className="fill-white/35" />
    <rect x="34" y="40" width="84" height="26" rx="13" className="fill-brand-cool" />
    <rect x="34" y="40" width="84" height="12" rx="6" className="fill-white/35" />
    <path
      d="M126 14l4 11 11 4-11 4-4 11-4-11-11-4 11-4z"
      className="fill-brand-warm"
    />
    <circle cx="20" cy="56" r="4" className="fill-brand-highlight" />
    <circle cx="144" cy="84" r="3" className="fill-brand-cool" />
  </svg>
)

/** A pie of expenses with a pulled-out slice: spending by category. */
export const PieIllustration = ({ className, ...props }: IllustrationProps) => (
  <svg viewBox="0 0 160 140" fill="none" aria-hidden="true" className={base(className)} {...props}>
    <circle cx="74" cy="72" r="52" className="fill-brand-track" />
    <path d="M74 72V20a52 52 0 0 1 49 34z" className="fill-brand-warm" />
    <path d="M74 72l49-18a52 52 0 0 1-9 57z" className="fill-brand-cool" />
    <path d="M74 72l40 39a52 52 0 0 1-58 8z" className="fill-brand-highlight" />
    <circle cx="74" cy="72" r="22" className="fill-brand" />
    <path d="M122 14l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" className="fill-brand-highlight" />
    <circle cx="142" cy="108" r="5" className="fill-brand-warm" />
    <circle cx="16" cy="28" r="3" className="fill-brand-cool" />
  </svg>
)

/** A statement sheet with an arrow going in: importing a file. */
export const UploadIllustration = ({ className, ...props }: IllustrationProps) => (
  <svg viewBox="0 0 160 140" fill="none" aria-hidden="true" className={base(className)} {...props}>
    <rect x="38" y="16" width="76" height="100" rx="10" className="fill-brand-foreground" />
    <rect x="50" y="34" width="30" height="6" rx="3" className="fill-brand-track" />
    <rect x="50" y="48" width="52" height="6" rx="3" className="fill-brand-muted/60" />
    <rect x="50" y="62" width="44" height="6" rx="3" className="fill-brand-muted/60" />
    <rect x="50" y="76" width="52" height="6" rx="3" className="fill-brand-muted/60" />
    <circle cx="112" cy="96" r="26" className="fill-brand-highlight" />
    <path
      d="M112 108V86m0 0l-9 9m9-9l9 9"
      className="stroke-brand"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="26" cy="40" r="4" className="fill-brand-warm" />
    <path d="M132 22l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" className="fill-brand-cool" />
  </svg>
)

/** A person in front of a shield: the account and its safety. */
export const ProfileIllustration = ({ className, ...props }: IllustrationProps) => (
  <svg viewBox="0 0 160 140" fill="none" aria-hidden="true" className={base(className)} {...props}>
    <circle cx="70" cy="70" r="54" className="fill-brand-track" />
    <circle cx="70" cy="56" r="20" className="fill-brand-warm" />
    <path d="M30 114a40 40 0 0 1 80 0z" className="fill-brand-cool" />
    <path
      d="M118 40l22 8v22c0 14-9 24-22 30-13-6-22-16-22-30V48z"
      className="fill-brand-highlight"
    />
    <path
      d="M108 70l7 7 13-14"
      className="stroke-brand"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="20" cy="26" r="4" className="fill-brand-highlight" />
  </svg>
)

/** Tags of different colours: categories. */
export const TagsIllustration = ({ className, ...props }: IllustrationProps) => (
  <svg viewBox="0 0 160 140" fill="none" aria-hidden="true" className={base(className)} {...props}>
    <path d="M24 46a10 10 0 0 1 10-10h42l30 30-40 40-42-42z" className="fill-brand-warm" />
    <circle cx="44" cy="54" r="6" className="fill-brand" />
    <path d="M70 100l36-36 24 24a10 10 0 0 1 0 14l-22 22a10 10 0 0 1-14 0z" className="fill-brand-cool" />
    <path d="M92 28l28 28-14 14-28-28z" className="fill-brand-highlight" />
    <path d="M136 22l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" className="fill-brand-warm" />
    <circle cx="18" cy="104" r="4" className="fill-brand-highlight" />
  </svg>
)
