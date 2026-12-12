/**
 * Currency formatter
 *
 * @param value formatter value
 * @param options Intl.NumberFormatOptions
 * @param locale locale string
 */
export const formatCurrency = (
  value: string | number,
  options?: Intl.NumberFormatOptions,
  locale = 'en-US',
): string => {
  const formatter = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: options?.currency ?? 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
    ...options,
  })

  return !Number.isNaN(+value) ? formatter.format(Number(value)) : ''
}
