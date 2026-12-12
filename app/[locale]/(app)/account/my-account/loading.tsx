import { Skeleton } from '@/shared/components/ui/skeleton'
import { Text } from '@/shared/components/ui/text'

const Loading = () => {
  return (
    <section className="flex flex-col gap-8">
      <Text as="h2" variant="h4" weight="semibold">
        My Account
      </Text>

      <div className="flex flex-col gap-6">
        <Skeleton className="h-8 w-1/4" />
        <Skeleton className="h-36 w-full" />
        <Skeleton className="h-8 w-1/4" />
      </div>

      <div className="border-b" />

      <div className="flex flex-col gap-6">
        <Skeleton className="h-8 w-1/4" />
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-8 w-1/4" />
      </div>

      <div className="border-b" />

      <div className="flex flex-col gap-6">
        <Skeleton className="h-8 w-1/4" />
        <Skeleton className="h-60 w-full" />
        <Skeleton className="h-8 w-1/4" />
      </div>
    </section>
  )
}

export default Loading
