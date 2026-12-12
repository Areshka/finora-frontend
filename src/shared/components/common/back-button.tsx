'use client'

import { ChevronLeftIcon } from 'lucide-react'
import { useRouter } from 'next/navigation'

import { Button } from '@/shared/components/ui/button'
import { useTransitionWithProgress } from '@/shared/hooks/use-transition-with-progress'

export const BackButton = () => {
  const router = useRouter()
  const [isPending, startTransition] = useTransitionWithProgress()

  const handleBack = () => {
    if (isPending) return

    startTransition(() => {
      router.back()
    })
  }

  return (
    <Button
      variant="ghost"
      className="flex items-center gap-1.5 p-0 h-auto hover:bg-transparent active:bg-transparent"
      onClick={handleBack}
    >
      <ChevronLeftIcon className="w-4 h-4 text-foreground" />
      Back
    </Button>
  )
}
