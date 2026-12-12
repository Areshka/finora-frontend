/**
 * Date formatter
 *
 * @param date Date value
 * @param options Intl.DateTimeFormatOptions
 * @param locale locale string
 */
export const formatDate = (
  date: string,
  options?: Intl.DateTimeFormatOptions,
  locale = 'en-US',
): string => {
  if (!date) return ''

  return new Intl.DateTimeFormat(locale, options).format(new Date(date))
}
