import { inferParserType, parseAsInteger, parseAsString, parseAsStringLiteral } from 'nuqs/server'

export const page = parseAsInteger.withDefault(1)
export const sort = parseAsString.withDefault('')
export const query = parseAsString.withDefault('')
export const order = parseAsStringLiteral(['asc', 'desc'])

export type PageType = inferParserType<typeof page>
export type SortType = inferParserType<typeof sort>
export type QueryType = inferParserType<typeof query>
export type OrderType = inferParserType<typeof order>
