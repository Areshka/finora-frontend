import { ReactNode } from 'react'

import { Text } from '@/shared/components/ui/text'

export const AuthLayoutV2 = ({ children }: { children: ReactNode }) => {
  return (
    <div className="flex pb-8 lg:h-screen lg:pb-0">
      <div className="hidden w-1/2 bg-gray-100 lg:flex items-center justify-center">
        <Text variant="h4" weight="medium">
          Aside Image or something else
        </Text>
      </div>

      <div className="flex w-full items-center justify-center lg:w-1/2 px-4">{children}</div>
    </div>
  )
}
