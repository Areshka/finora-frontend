import dynamic from 'next/dynamic'

/** The form with its fields and checks is loaded only once somebody opens it. */
export const LazyOperationFormDialog = dynamic(
  () => import('./operation-form-dialog').then((module) => module.OperationFormDialog),
  { ssr: false },
)
