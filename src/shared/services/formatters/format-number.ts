/**
 * Number formatter
 *
 * @param value formatted value
 * @param options Intl.NumberFormatOptions
 * @param locale locale string
 */
export const formatNumber = (
  value: string | number,
  options?: Intl.NumberFormatOptions,
  locale = 'en-US',
): string => {
  const formatter = new Intl.NumberFormat(locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
    ...options,
  })

  return formatter.format(Number(value))
}
