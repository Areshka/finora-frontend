const PAGE = /^[1-9]\d{0,5}$/
const MONTH = /^((19|20)\d{2}|2100)-(0[1-9]|1[0-2])$/
// As strict as the API: an address it would refuse is left out here
const ID = /^[\da-f]{8}-[\da-f]{4}-[1-8][\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i
const AMOUNT = /^(0|[1-9]\d{0,11})(\.\d{1,2})?$/

export const SEARCH_LENGTH = 100

const toMonth = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`

const KYIV_DATE = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Europe/Kyiv',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

/** Today as `YYYY-MM-DD`. The current day and month are told in Kyiv, on the server and here. */
export const kyivToday = (now = new Date()) => KYIV_DATE.format(now)

export const shiftMonth = (month: string, by: number) => {
  const [year = 0, number = 1] = month.split('-').map(Number)

  return toMonth(new Date(year, number - 1 + by, 1))
}

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value)

/** What narrows the list of a month; an empty string is no condition. */
export interface OperationFilters {
  category: string
  from: string
  to: string
  search: string
}

export const NO_FILTERS: OperationFilters = { category: '', from: '', to: '', search: '' }

export const hasFilters = (filters: OperationFilters) => Object.values(filters).some(Boolean)

/** An amount as a person types it, with a comma or a dot; `null` when it is not an amount. */
export const toAmountBound = (value: string) => {
  const amount = value.trim().replace(',', '.')

  if (!amount) return ''

  return AMOUNT.test(amount) ? amount : null
}

type SearchParams = Record<string, string | string[] | undefined>

/** The month of the address; a wrong value gives the current month. */
export const parseMonth = (searchParams: SearchParams) => {
  const month = first(searchParams.month) ?? ''

  return MONTH.test(month) ? month : kyivToday().slice(0, 7)
}

/** The month, page and filters from the address; wrong values are left out. */
export const parseOperationsSearchParams = (searchParams: SearchParams) => {
  const page = first(searchParams.page) ?? ''
  const category = first(searchParams.category) ?? ''
  let from = toAmountBound(first(searchParams.from) ?? '') ?? ''
  let to = toAmountBound(first(searchParams.to) ?? '') ?? ''

  if (from && to && Number(from) > Number(to)) [from, to] = ['', '']

  return {
    month: parseMonth(searchParams),
    page: PAGE.test(page) ? Number(page) : 1,
    filters: {
      category: ID.test(category) ? category : '',
      from,
      to,
      search: (first(searchParams.search) ?? '').replaceAll('\0', '').slice(0, SEARCH_LENGTH),
    },
  }
}

/** The address of a month, of a page of it (the first has no parameter) and of its filters. */
export const operationsPath = (month: string, page = 1, filters: OperationFilters = NO_FILTERS) => {
  const query = new URLSearchParams({ month })

  if (page > 1) query.set('page', String(page))
  for (const [key, value] of Object.entries(filters)) {
    if (value) query.set(key, value)
  }

  return `/operations?${query}`
}
