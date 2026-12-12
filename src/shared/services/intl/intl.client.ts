import type { IntlShape } from 'react-intl'

const intl = {
  instance: null as unknown as IntlShape,
}

export const getClientIntl = () => {
  return intl.instance
}

export const setClientIntl = (newIntl: IntlShape) => {
  intl.instance = newIntl
}
