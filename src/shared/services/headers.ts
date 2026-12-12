export const setAuthorization = (accessToken: string) =>
  accessToken
    ? {
        Authorization: `Bearer ${accessToken}`,
      }
    : {}
