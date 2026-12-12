---
name: fe-api
description: REST API layer: OpenAPI codegen (openapi-typescript), the shared openapi-fetch client, ApiEndpointType typing, error handling, data mapping and where api segments live; references/auth.md covers token contracts and session handling. Use when adding or changing an endpoint, API types, error handling, or auth tokens.
---

## REST API codegen workflow

- Keep OpenAPI types in sync. Run `pnpm generate:api-types` (openapi-typescript) before changing or using endpoints; never hand-edit generated files.
- If the schema is local, regenerate the schema first, then the types. After generation, run type-check to ensure no breakages.
- Store generated types and the API client in `shared/services/api`. Do not duplicate clients elsewhere.

## API client and typing

- Use the shared `client` from `shared/services/api/api.ts` (openapi-fetch) with its middleware and `env.APP_URL` baseUrl; do not create ad-hoc clients.
- Type endpoints with the shared `ApiEndpointType` (aka `ApiType` in docs) generic for `paths`/method/content-type. Keep any helpers (query serializer, authorization headers) from `shared/services/api`.
- Place endpoint functions in each slice’s `api` segment (e.g., `entities/<slice>/api/api.ts`) and export them via that slice’s `index.ts`. Higher layers may consume them, lower shared layers only expose the client/types.
- Call endpoints via `client.METHOD('/path', { params/body/... })`; rely on generated `paths` keys for correct typing.

## Basic example

Here's how API endpoints should be declared in `api.ts` files:

```typescript
import { client, type ApiEndpointType } from '@/shared/services/api/api'

// Authentication API Types using ApiEndpointType
export type LoginApi = ApiEndpointType<'/api/v1/users/sign_in', 'post'>

// Response type helpers
export type LoginResponse = NonNullable<LoginApi['Data']>

/**
 * Sign in with email and password
 * POST /api/v1/users/sign_in
 */
export const login = async (params: LoginApi['Request']) => {
  const response = await client.POST('/api/v1/users/sign_in', {
    ...params,
  })

  return response.data
}
```

## Usage example

All parameter types can be used together. Each parameter type is optional and depends on the endpoint definition:

```typescript
// Endpoint definition
export type UpdateRequestApi = ApiEndpointType<'/api/v1/requests/{request_id}', 'put'>
export type UpdateRequestResponse = NonNullable<UpdateRequestApi['Data']>

export const updateRequest = async (
  params: UpdateRequestApi['Request'],
) => {
  const response = await client.PUT('/api/v1/requests/{request_id}', {
    ...params,
  })

  return response.data
}

// Usage with all parameter types (all are optional, use only what the endpoint requires)
const response = await updateRequest({
  params: {
    path: {
      request_id: 'test', // Path parameters from URL template
    },
    query: {
      s: 'search', // Query string parameters
      include: 'details',
    },
  },
  body: {
    username: 'test', // Request body (for POST, PUT, PATCH)
    status: 'active',
  },
  headers: {
    Authorization: 'Bearer token123', // Custom headers
  },
})
```

**Important:**

- Do NOT wrap API calls in try-catch blocks
- Do NOT call `handleApiError` in `api.ts` files
- Let errors propagate to the caller, where error handling should be done

## Error handling

- **Error handling should be done at the lowest level possible** - in the calling code (model segment, hooks, components), not in `api.ts` files.
- **Do NOT handle errors in `api.ts` files** - these files should only make API calls and return responses/errors. Let errors propagate to the caller.
- Use shared error utilities from `shared/services/error`: `handleApiError` for general API calls; `handleFormError` (via `useHandleFormError`) for forms. Do not hand-roll toasters for API errors.
- Default behavior shows a toaster; customize by passing `{ onApiError, onUnknownError }` options to `handleApiError` when needed.

## Forms and data mapping

- Form-side endpoint usage lives in the model segment. Map form values to request bodies so only filled values are sent; set empty fields to `undefined` instead of empty strings.

## Placement checklist

- Generated types + client + helpers: `shared/services/api`.
- Error handling utilities: `shared/services/error`.
- Endpoint implementations: slice `api` segment; re-export from the slice’s `index.ts`.
