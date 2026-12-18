import type { StaticImageData } from 'next/image'

import type { Locale } from '@/shared/services/intl/i18n.config'

import enCategories from '@/shared/assets/guide/en/categories.jpg'
import enDashboard from '@/shared/assets/guide/en/dashboard.jpg'
import enImport from '@/shared/assets/guide/en/import.jpg'
import enImports from '@/shared/assets/guide/en/imports.jpg'
import enOperations from '@/shared/assets/guide/en/operations.jpg'
import ukCategories from '@/shared/assets/guide/uk/categories.jpg'
import ukDashboard from '@/shared/assets/guide/uk/dashboard.jpg'
import ukImport from '@/shared/assets/guide/uk/import.jpg'
import ukImports from '@/shared/assets/guide/uk/imports.jpg'
import ukOperations from '@/shared/assets/guide/uk/operations.jpg'

export type GuideScreen = 'import' | 'operations' | 'categories' | 'dashboard' | 'imports'

/** The screenshots under the guide text, one set per language */
export const guideScreens: Record<Locale, Record<GuideScreen, StaticImageData>> = {
  uk: {
    import: ukImport,
    operations: ukOperations,
    categories: ukCategories,
    dashboard: ukDashboard,
    imports: ukImports,
  },
  en: {
    import: enImport,
    operations: enOperations,
    categories: enCategories,
    dashboard: enDashboard,
    imports: enImports,
  },
}
