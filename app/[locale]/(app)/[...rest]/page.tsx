import { notFound } from 'next/navigation'

// The layout prerenders the two locales only; any other address still has to reach `notFound`
// eslint-disable-next-line @typescript-eslint/naming-convention -- name is fixed by Next.js
export const dynamicParams = true

// Without this route an unknown address gets the bare Next.js page instead of `../not-found`
const UnknownPage = () => notFound()

export default UnknownPage
