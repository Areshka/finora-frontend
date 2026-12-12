import { Logo } from '@/shared/components/common/logo'

import { DesktopMenu } from './desktop-menu'
import { DesktopNavigation } from './desktop-navigation'
import { MobileSidebarMenu } from './mobile-sidebar-menu'

export const Header = () => {
  return (
    <header className="flex flex-col py-4 z-50 w-full border-b h-20">
      <div className="container-xl flex-1">
        <div className="h-full grid grid-cols-2 md:grid-cols-5 items-center">
          <div className="flex items-center">
            <Logo />
          </div>

          <DesktopNavigation className="md:col-span-3" />

          <div className="flex items-center justify-end gap-4">
            <div className="flex md:hidden">
              <MobileSidebarMenu />
            </div>

            <div className="hidden md:flex">
              <DesktopMenu />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
