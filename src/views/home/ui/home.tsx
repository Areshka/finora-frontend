import { SwitchLanguage } from '@/shared/components/common/switch-language'
import { FormattedMessage } from '@/shared/components/intl'
import { Text } from '@/shared/components/ui/text'

export const Home = () => {
  return (
    <div className="container-xl py-8 gap-4">
      <div className="gap-4 flex flex-col">
        <Text variant="h4">
          <FormattedMessage defaultMessage="Home" id="home.title" />
        </Text>
        <div>
          <SwitchLanguage />
        </div>
      </div>
    </div>
  )
}
