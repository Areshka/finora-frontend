import { RefinementCtx } from 'zod'

import { isOfType } from '@/shared/lib/is-of-type'

const minLengthMsg = (minCharacters = 1) => `Should be ${minCharacters} characters or more`
const maxLengthMsg = (maxCharacters = 50) => `Should be ${maxCharacters} characters or less`

export const stringLength =
  (maxLength = 50, minLength = 1, required = true) =>
  (value: string | undefined | null, ctx: RefinementCtx) => {
    if (isOfType.isUndefined(value) || isOfType.null(value) || (!required && value === '')) return

    if (value.trim().length < minLength) {
      ctx.addIssue({
        code: 'too_small',
        minimum: minLength,
        origin: 'string',
        inclusive: true,
        message: minLengthMsg(minLength),
      })
    }

    if (value.length > maxLength) {
      ctx.addIssue({
        code: 'too_big',
        maximum: maxLength,
        origin: 'string',
        inclusive: true,
        message: maxLengthMsg(maxLength),
      })
    }
  }
