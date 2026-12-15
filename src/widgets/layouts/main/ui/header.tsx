import { Logo } from '@/shared/components/common/logo'

import { DesktopMenu } from './desktop-menu'
import { DesktopNavigation } from './desktop-navigation'
import { MobileSidebarMenu } from './mobile-sidebar-menu'

export const Header = () => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/90 backdrop-blur-md supports-[backdrop-filter]:bg-background/75">
      <div className="container-xl flex h-16 flex-row items-center gap-4 md:h-18 md:gap-6">
        <Logo />

        <DesktopNavigation className="md:ms-2" />

        <div className="ms-auto flex flex-row items-center">
          <div className="flex md:hidden">
            <MobileSidebarMenu />
          </div>

          <div className="hidden md:flex">
            <DesktopMenu />
          </div>
        </div>
      </div>
    </header>
  )
}
