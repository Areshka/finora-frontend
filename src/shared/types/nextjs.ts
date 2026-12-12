export interface ServerComponentProps<
  TParams = { slug: string },
  TSearchParams = Record<string, string | string[] | undefined>,
> {
  params: TParams
  searchParams?: TSearchParams
}
