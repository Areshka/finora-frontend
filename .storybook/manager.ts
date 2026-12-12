import { addons } from 'storybook/manager-api'
import { defaultConfig, type TagBadgeParameters } from 'storybook-addon-tag-badges/manager-helpers'

addons.setConfig({
  tagBadges: [
    {
      tags: 'stable',
      badge: {
        text: 'Stable',
        tooltip: 'This component is stable and ready for production.',
        style: {
          backgroundColor: 'green',
          color: 'white',
        },
      },
      display: {
        sidebar: [
          {
            type: 'component',
            skipInherited: false,
          },
        ],
        toolbar: true,
        mdx: true,
      },
    },
    // Place the default config after your custom matchers.
    ...defaultConfig,
  ] satisfies TagBadgeParameters,
})
