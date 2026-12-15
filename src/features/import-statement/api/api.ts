import { type ApiEndpointType, client, setAuthorization } from '@/shared/services/api/api'

export type PreviewApi = ApiEndpointType<'/api/v1/imports/preview', 'post'>
export type ImportPreview = NonNullable<PreviewApi['Data']>
export type PreviewedOperation = ImportPreview['operations'][number]

export type ConfirmApi = ApiEndpointType<'/api/v1/imports', 'post'>
export type ConfirmedOperation = NonNullable<ConfirmApi['Body']>['operations'][number]

export const previewImport = async (accessToken: string, file: File) => {
  const response = await client.POST('/api/v1/imports/preview', {
    headers: setAuthorization(accessToken),
    // The contract types a binary field as a string
    body: { file: file as unknown as string },
    bodySerializer: () => {
      const form = new FormData()
      form.append('file', file)

      return form
    },
  })

  // The middleware throws on a failed request, so a missing body is a broken one
  if (!response.data) throw new Error('Empty response')

  return response.data
}

export const confirmImport = async (accessToken: string, operations: ConfirmedOperation[]) => {
  const response = await client.POST('/api/v1/imports', {
    headers: setAuthorization(accessToken),
    body: { operations },
  })

  // The middleware throws on a failed request, so a missing body is a broken one
  if (!response.data) throw new Error('Empty response')

  return response.data
}
