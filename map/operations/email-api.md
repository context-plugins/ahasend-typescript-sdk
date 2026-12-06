<!-- Generated file — do not edit; regenerated with the SDK. -->

# EmailApi — operations

Accessor: `client.emailApi` · Source: `src/resources/email-api.ts` · 1 operation · Request and error types: namespace `EmailApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `ahasend`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### sendEmail

- **Server**: `defaultAhaSendEmailApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `sendEmail(request: EmailApi.SendEmailRequest, options?: RequestOptions): ApiPromise<SuccessfulResponse, EmailApi.SendEmailError>`
- **Wire**: `POST /email/send`
- **Auth**: `apiKey`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SuccessfulResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `EmailApi.SendEmailError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestResponse"` [400] `BadRequestResponse` · `"accessDeniedResponse"` [403] `AccessDeniedResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EmailApi.SendEmailRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Email` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Email` | `emailSchema` | `src/models/email.ts` |
| `SuccessfulResponse` | `successfulResponseSchema` | `src/models/successful-response.ts` |
| `BadRequestResponse` | `badRequestResponseSchema` | `src/models/bad-request-response.ts` |
| `AccessDeniedResponse` | `accessDeniedResponseSchema` | `src/models/access-denied-response.ts` |

