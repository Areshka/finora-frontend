import { Logo } from '@/shared/components/common/logo'
import { Text } from '@/shared/components/ui/text'

export const Footer = () => {
  return (
    <footer className="flex border-t">
      <div className="container-xl py-10 grid grid-cols-1 gap-6 lg:grid-cols-6 items-center">
        <div className="flex justify-center lg:justify-start">
          <Logo />
        </div>
        <div className="hidden lg:block lg:col-span-4" />
        <div className="flex justify-center lg:justify-end">
          <Text className="text-muted-foreground text-center lg:text-right">© 2025 Finora</Text>
        </div>
      </div>
    </footer>
  )
}
