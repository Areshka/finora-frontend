const PAGE = /^[1-9]\d{0,5}$/
const MONTH = /^(19|20)\d{2}-(0[1-9]|1[0-2])$/

export const toMonth = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`

export const shiftMonth = (month: string, by: number) => {
  const [year = 0, number = 1] = month.split('-').map(Number)

  return toMonth(new Date(year, number - 1 + by, 1))
}

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value)

/** The month and page from the address; a wrong value gives the current month and page 1. */
export const parseOperationsSearchParams = (
  searchParams: Record<string, string | string[] | undefined>,
) => {
  const month = first(searchParams.month) ?? ''
  const page = first(searchParams.page) ?? ''

  return {
    month: MONTH.test(month) ? month : toMonth(new Date()),
    page: PAGE.test(page) ? Number(page) : 1,
  }
}

/** The address of a month, and of a page of it (the first page has no parameter). */
export const operationsPath = (month: string, page = 1) =>
  `/operations?month=${month}${page > 1 ? `&page=${page}` : ''}`
