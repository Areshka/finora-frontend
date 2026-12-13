/**
 * A Google of our own for the browser tests: the consent screen is a form, where the test
 * chooses the email. The web app and the API must both run with `GOOGLE_ISSUER` set to it.
 */
import { generateKeyPairSync, randomUUID, sign } from 'crypto'
import { createServer, type IncomingMessage, type ServerResponse } from 'http'

interface Grant {
  clientId: string
  email: string
  verified: boolean
}

const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 })
// New with every start, so that the API fetches the key again
const keyId = randomUUID()
const grants = new Map<string, Grant>()

const encode = (value: unknown) => Buffer.from(JSON.stringify(value)).toString('base64url')

const idToken = (issuer: string, { clientId, email, verified }: Grant) => {
  const now = Math.floor(Date.now() / 1000)
  const data = `${encode({ alg: 'RS256', typ: 'JWT', kid: keyId })}.${encode({
    iss: issuer,
    aud: clientId,
    sub: email,
    email,
    email_verified: verified,
    iat: now,
    exp: now + 3600,
  })}`

  return `${data}.${sign('RSA-SHA256', Buffer.from(data), privateKey).toString('base64url')}`
}

const escape = (value: string) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;')

const consentScreen = (query: URLSearchParams) => `<!doctype html>
<title>Fake Google</title>
<form action="/consent">
  ${[...query]
    .map(([name, value]) => `<input type="hidden" name="${escape(name)}" value="${escape(value)}">`)
    .join('')}
  <label>Email <input name="email" required></label>
  <label><input type="checkbox" name="unverified"> Unverified</label>
  <button name="decision" value="allow">Continue</button>
  <button name="decision" value="cancel" formnovalidate>Cancel</button>
</form>`

const readBody = async (request: IncomingMessage) => {
  let body = ''
  for await (const chunk of request) body += chunk

  return new URLSearchParams(body)
}

const json = (response: ServerResponse, status: number, body: unknown) => {
  response.writeHead(status, { 'Content-Type': 'application/json' })
  response.end(JSON.stringify(body))
}

export const startFakeGoogle = async (issuer: string): Promise<() => void> => {
  const server = createServer(async (request, response) => {
    const url = new URL(request.url ?? '/', issuer)
    const query = url.searchParams

    if (url.pathname === '/.well-known/openid-configuration') {
      return json(response, 200, {
        issuer,
        authorization_endpoint: `${issuer}/authorize`,
        token_endpoint: `${issuer}/token`,
        jwks_uri: `${issuer}/jwks`,
        response_types_supported: ['code'],
        subject_types_supported: ['public'],
        id_token_signing_alg_values_supported: ['RS256'],
      })
    }

    if (url.pathname === '/jwks') {
      const key = { ...publicKey.export({ format: 'jwk' }), kid: keyId, alg: 'RS256' }

      return json(response, 200, { keys: [key] })
    }

    if (url.pathname === '/authorize') {
      response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
      return response.end(consentScreen(query))
    }

    if (url.pathname === '/consent') {
      const back = new URL(query.get('redirect_uri') ?? '')
      back.searchParams.set('state', query.get('state') ?? '')

      if (query.get('decision') === 'allow') {
        const code = randomUUID()
        grants.set(code, {
          clientId: query.get('client_id') ?? '',
          email: query.get('email') ?? '',
          verified: !query.has('unverified'),
        })
        back.searchParams.set('code', code)
      } else {
        back.searchParams.set('error', 'access_denied')
      }

      response.writeHead(302, { Location: back.toString() })
      return response.end()
    }

    if (url.pathname === '/token') {
      const code = (await readBody(request)).get('code') ?? ''
      const grant = grants.get(code)
      grants.delete(code)

      if (!grant) return json(response, 400, { error: 'invalid_grant' })

      return json(response, 200, {
        access_token: randomUUID(),
        token_type: 'Bearer',
        expires_in: 3600,
        id_token: idToken(issuer, grant),
      })
    }

    return json(response, 404, {})
  })

  await new Promise<void>((resolve, reject) => {
    server.once('error', reject)
    server.listen(Number(new URL(issuer).port), resolve)
  })

  return () => server.close()
}
