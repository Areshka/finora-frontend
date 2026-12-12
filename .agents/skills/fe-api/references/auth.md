
## Key points

- Shared auth types and utils live in `src/entities/auth`.
- Shared types: `AccessTokenData` (id, email, confirmed, type, exp) and `UpdateAuthSession` (accessToken?, refreshToken?). Shared utils: `decodeToken`, `isExpiredToken`.
- Idea: the app shell receives access/refresh tokens from the API, stores them in its own session/store, and passes them down into shared features.

## Web (Next.js)

- Uses NextAuth with JWT strategy and Credentials provider (`auth.ts` + `app/api/auth/[...nextauth]/route.ts`).
- Sign-in: `signIn('credentials', { token, refreshToken, redirect: false })` — tokens come from feature API responses (`SignInSuccessData`, etc.).
- `jwt` callback:
  - When `user` (after signIn), puts tokens into the JWT and decodes `accessTokenData` via `jwtDecode`.
  - When `trigger === 'update'`, accepts `UpdateAuthSession` to manually update tokens (e.g., after refresh).
  - When `accessTokenData.exp` is expired, tries `refreshJWTToken` (TODO implementation); without refresh marks `ExpiredAccessToken`.
- `session` callback adds to session: `accessToken`, `accessTokenData`, `error?`.
- Session access:
  - Server components/routes: `getServerSession(authConfig)`.
  - Client: `useSession()` from `next-auth/react`; data matches the extended interface (see declarations in `auth.ts`).
- Logout: `signOut()` from `next-auth/react`.

## How to use in shared code

- Do not create your own auth providers/stores here. Shared code expects tokens/session to be provided from the app (props, context, API client params).
- Use only shared types and utils (`AccessTokenData`, `UpdateAuthSession`, `decodeToken`, `isExpiredToken`) to avoid duplicating logic inside apps.
