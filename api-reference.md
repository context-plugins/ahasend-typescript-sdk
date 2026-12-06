# Reference

> Source: [AhasendClient](src/client.ts)

## Accounts

> Source: [Accounts](src/resources/accounts.ts)

<details>
<summary><code>addAccountMember(request: Accounts.AddAccountMemberRequest, options?: RequestOptions): ApiPromise&lt;UserAccount, Accounts.AddAccountMemberError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds a new member to the account

**Validation Requirements:**
- `email` must be a valid email address
- `role` must be one of: Administrator, Developer, Analyst, Billing Manager

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accounts.addAccountMember({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { email: "user@example.com", role: RoleAddMemberRequest.Administrator },
  });
  // TODO: Handle 'response' of type UserAccount
} catch (err) {
  // TODO: Handle 'err' of type Accounts.AddAccountMemberError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts
  .addAccountMember({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { email: "user@example.com", role: RoleAddMemberRequest.Administrator },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UserAccount
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>idempotencyKey?</code> | <code>string</code> | Optional idempotency key for safe request retries. Must be a unique string for each logical request.<br>An identical request with a completed stored outcome returns the original status and body. An in-progress<br>execution returns 409, a changed method/path/body returns 422, and a released 5xx execution may run again.<br>Keys for non-secret responses expire after 24 hours. API-key create responses include a one-time `secret_key`,<br>so successful encrypted replay responses for those operations expire after 5 minutes. |
| <code>body</code> | <code>[AddMemberRequest](src/models/add-member-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.addAccountMember(request)`

- **OnSuccess**: <code>[UserAccount](src/models/user-account.ts)</code>
- **OnError**: throws <code>[Accounts.AddAccountMemberError](src/resources/accounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accounts.addAccountMember(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UserAccount, Accounts.AddAccountMemberError&gt;</code>, with `result.value` of type <code>[UserAccount](src/models/user-account.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccount(request: Accounts.GetAccountRequest, options?: RequestOptions): ApiPromise&lt;Account, Accounts.GetAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns account information

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accounts.getAccount({ accountId: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type Account
} catch (err) {
  // TODO: Handle 'err' of type Accounts.GetAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts
  .getAccount({ accountId: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Account
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.getAccount(request)`

- **OnSuccess**: <code>[Account](src/models/account.ts)</code>
- **OnError**: throws <code>[Accounts.GetAccountError](src/resources/accounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accounts.getAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Account, Accounts.GetAccountError&gt;</code>, with `result.value` of type <code>[Account](src/models/account.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccountMembers(request: Accounts.GetAccountMembersRequest, options?: RequestOptions): ApiPromise&lt;AccountMembersResponse, Accounts.GetAccountMembersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of account members

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accounts.getAccountMembers({
    accountId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type AccountMembersResponse
} catch (err) {
  // TODO: Handle 'err' of type Accounts.GetAccountMembersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts
  .getAccountMembers({ accountId: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AccountMembersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.getAccountMembers(request)`

- **OnSuccess**: <code>[AccountMembersResponse](src/models/account-members-response.ts)</code>
- **OnError**: throws <code>[Accounts.GetAccountMembersError](src/resources/accounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accounts.getAccountMembers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AccountMembersResponse, Accounts.GetAccountMembersError&gt;</code>, with `result.value` of type <code>[AccountMembersResponse](src/models/account-members-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeAccountMember(request: Accounts.RemoveAccountMemberRequest, options?: RequestOptions): ApiPromise&lt;SuccessResponse, Accounts.RemoveAccountMemberError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a member from the account

**Restrictions:**
- You cannot delete yourself
- You cannot delete the account owner

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accounts.removeAccountMember({
    accountId: "00000000-0000-0000-0000-000000000000",
    userId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type SuccessResponse
} catch (err) {
  // TODO: Handle 'err' of type Accounts.RemoveAccountMemberError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts
  .removeAccountMember({
    accountId: "00000000-0000-0000-0000-000000000000",
    userId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SuccessResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>userId</code> | <code>string</code> | User ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.removeAccountMember(request)`

- **OnSuccess**: <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: throws <code>[Accounts.RemoveAccountMemberError](src/resources/accounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accounts.removeAccountMember(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SuccessResponse, Accounts.RemoveAccountMemberError&gt;</code>, with `result.value` of type <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAccount(request: Accounts.UpdateAccountRequestParams, options?: RequestOptions): ApiPromise&lt;Account, Accounts.UpdateAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates account settings

**Validation Requirements:**
- `name` must be maximum 255 characters
- `website` must be a domain such as `acme.com`, or an http(s) URL such as `https://acme.com`; it is stored as the host, so `https://acme.com/team` is read back as `acme.com`. Maximum 255 characters
- `message_metadata_retention` must be between 1 and 30 days
- `message_data_retention` must be between 0 and 30 days

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accounts.updateAccount({
    accountId: "00000000-0000-0000-0000-000000000000",
    body: {},
  });
  // TODO: Handle 'response' of type Account
} catch (err) {
  // TODO: Handle 'err' of type Accounts.UpdateAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts
  .updateAccount({ accountId: "00000000-0000-0000-0000-000000000000", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Account
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>body</code> | <code>[UpdateAccountRequest](src/models/update-account-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.updateAccount(request)`

- **OnSuccess**: <code>[Account](src/models/account.ts)</code>
- **OnError**: throws <code>[Accounts.UpdateAccountError](src/resources/accounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accounts.updateAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Account, Accounts.UpdateAccountError&gt;</code>, with `result.value` of type <code>[Account](src/models/account.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ApiKeys

> Source: [ApiKeys](src/resources/api-keys.ts)

<details>
<summary><code>createApiKey(request: ApiKeys.CreateApiKeyRequestParams, options?: RequestOptions): ApiPromise&lt;V2AccountsApiKeysResponse, ApiKeys.CreateApiKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new API key with the specified scopes

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.apiKeys.createApiKey({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { label: "some example string", scopes: ["some example string"] },
  });
  // TODO: Handle 'response' of type V2AccountsApiKeysResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiKeys.CreateApiKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apiKeys
  .createApiKey({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { label: "some example string", scopes: ["some example string"] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V2AccountsApiKeysResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>idempotencyKey?</code> | <code>string</code> | Optional idempotency key for safe request retries. Must be a unique string for each logical request.<br>An identical request with a completed stored outcome returns the original status and body. An in-progress<br>execution returns 409, a changed method/path/body returns 422, and a released 5xx execution may run again.<br>Keys for non-secret responses expire after 24 hours. API-key create responses include a one-time `secret_key`,<br>so successful encrypted replay responses for those operations expire after 5 minutes. |
| <code>body</code> | <code>[CreateApiKeyRequest](src/models/create-api-key-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apiKeys.createApiKey(request)`

- **OnSuccess**: <code>[V2AccountsApiKeysResponse](src/models/v2-accounts-api-keys-response.ts)</code>
- **OnError**: throws <code>[ApiKeys.CreateApiKeyError](src/resources/api-keys.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apiKeys.createApiKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V2AccountsApiKeysResponse, ApiKeys.CreateApiKeyError&gt;</code>, with `result.value` of type <code>[V2AccountsApiKeysResponse](src/models/v2-accounts-api-keys-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteApiKey(request: ApiKeys.DeleteApiKeyRequest, options?: RequestOptions): ApiPromise&lt;SuccessResponse, ApiKeys.DeleteApiKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an API key

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.apiKeys.deleteApiKey({
    accountId: "00000000-0000-0000-0000-000000000000",
    keyId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type SuccessResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiKeys.DeleteApiKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apiKeys
  .deleteApiKey({
    accountId: "00000000-0000-0000-0000-000000000000",
    keyId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SuccessResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>keyId</code> | <code>string</code> | API Key ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apiKeys.deleteApiKey(request)`

- **OnSuccess**: <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: throws <code>[ApiKeys.DeleteApiKeyError](src/resources/api-keys.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apiKeys.deleteApiKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SuccessResponse, ApiKeys.DeleteApiKeyError&gt;</code>, with `result.value` of type <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApiKey(request: ApiKeys.GetApiKeyRequest, options?: RequestOptions): ApiPromise&lt;ApiKey, ApiKeys.GetApiKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a specific API key by ID

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.apiKeys.getApiKey({
    accountId: "00000000-0000-0000-0000-000000000000",
    keyId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type ApiKey
} catch (err) {
  // TODO: Handle 'err' of type ApiKeys.GetApiKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apiKeys
  .getApiKey({
    accountId: "00000000-0000-0000-0000-000000000000",
    keyId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiKey
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>keyId</code> | <code>string</code> | API Key ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apiKeys.getApiKey(request)`

- **OnSuccess**: <code>[ApiKey](src/models/api-key.ts)</code>
- **OnError**: throws <code>[ApiKeys.GetApiKeyError](src/resources/api-keys.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apiKeys.getApiKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiKey, ApiKeys.GetApiKeyError&gt;</code>, with `result.value` of type <code>[ApiKey](src/models/api-key.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApiKeys(request: ApiKeys.GetApiKeysRequest, options?: RequestOptions): ApiPromise&lt;PaginatedApiKeysResponse, ApiKeys.GetApiKeysError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of API keys for the account

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.apiKeys.getApiKeys({ accountId: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type PaginatedApiKeysResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiKeys.GetApiKeysError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apiKeys
  .getApiKeys({ accountId: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PaginatedApiKeysResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>limit?</code> | <code>number</code> | Maximum number of items to return<br>**Default**: 100 |
| <code>after?</code> | <code>string</code> | Pagination cursor for the next page. Provide the value provided in `next_cursor` from the response. |
| <code>before?</code> | <code>string</code> | Pagination cursor for the previous page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apiKeys.getApiKeys(request)`

- **OnSuccess**: <code>[PaginatedApiKeysResponse](src/models/paginated-api-keys-response.ts)</code>
- **OnError**: throws <code>[ApiKeys.GetApiKeysError](src/resources/api-keys.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apiKeys.getApiKeys(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PaginatedApiKeysResponse, ApiKeys.GetApiKeysError&gt;</code>, with `result.value` of type <code>[PaginatedApiKeysResponse](src/models/paginated-api-keys-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateApiKey(request: ApiKeys.UpdateApiKeyRequestParams, options?: RequestOptions): ApiPromise&lt;ApiKey, ApiKeys.UpdateApiKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing API key's label and scopes

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.apiKeys.updateApiKey({
    accountId: "00000000-0000-0000-0000-000000000000",
    keyId: "00000000-0000-0000-0000-000000000000",
    body: { label: "some example string" },
  });
  // TODO: Handle 'response' of type ApiKey
} catch (err) {
  // TODO: Handle 'err' of type ApiKeys.UpdateApiKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apiKeys
  .updateApiKey({
    accountId: "00000000-0000-0000-0000-000000000000",
    keyId: "00000000-0000-0000-0000-000000000000",
    body: { label: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiKey
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>keyId</code> | <code>string</code> | API Key ID |
| <code>body</code> | <code>[UpdateApiKeyRequestUpdateApiKeyAnyOf](src/models/unions/update-api-key-request-update-api-key-any-of.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apiKeys.updateApiKey(request)`

- **OnSuccess**: <code>[ApiKey](src/models/api-key.ts)</code>
- **OnError**: throws <code>[ApiKeys.UpdateApiKeyError](src/resources/api-keys.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apiKeys.updateApiKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiKey, ApiKeys.UpdateApiKeyError&gt;</code>, with `result.value` of type <code>[ApiKey](src/models/api-key.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CampaignTemplates

> Source: [CampaignTemplates](src/resources/campaign-templates.ts)

<details>
<summary><code>createCampaignTemplate(request: CampaignTemplates.CreateCampaignTemplateRequestParams, options?: RequestOptions): ApiPromise&lt;CampaignTemplate, CampaignTemplates.CreateCampaignTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a campaign template. A campaign template has no draft: what
the request sets is what a campaign made from the template copies.

`content.mjml` makes an `advanced` campaign template and
`content.html` an `html` one. A campaign template with neither must
name its `editor`; without `content` it is created with an empty
design, which the dashboard's editor opens. The editor never changes
after create.

MJML is compiled in strict mode, and HTML must use full `https://`
URLs for its images and stylesheets: the API cannot upload files.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.campaignTemplates.createCampaignTemplate({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { name: "some example string" },
  });
  // TODO: Handle 'response' of type CampaignTemplate
} catch (err) {
  // TODO: Handle 'err' of type CampaignTemplates.CreateCampaignTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.campaignTemplates
  .createCampaignTemplate({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { name: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CampaignTemplate
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>idempotencyKey?</code> | <code>string</code> | Optional idempotency key for safe request retries. Must be a unique string for each logical request.<br>An identical request with a completed stored outcome returns the original status and body. An in-progress<br>execution returns 409, a changed method/path/body returns 422, and a released 5xx execution may run again.<br>Keys for non-secret responses expire after 24 hours. API-key create responses include a one-time `secret_key`,<br>so successful encrypted replay responses for those operations expire after 5 minutes. |
| <code>body</code> | <code>[CreateCampaignTemplateRequest](src/models/create-campaign-template-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.campaignTemplates.createCampaignTemplate(request)`

- **OnSuccess**: <code>[CampaignTemplate](src/models/campaign-template.ts)</code>
- **OnError**: throws <code>[CampaignTemplates.CreateCampaignTemplateError](src/resources/campaign-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.campaignTemplates.createCampaignTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CampaignTemplate, CampaignTemplates.CreateCampaignTemplateError&gt;</code>, with `result.value` of type <code>[CampaignTemplate](src/models/campaign-template.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCampaignTemplate(request: CampaignTemplates.DeleteCampaignTemplateRequest, options?: RequestOptions): ApiPromise&lt;SuccessResponse, CampaignTemplates.DeleteCampaignTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a campaign template, as the dashboard does. Campaigns made
from it keep their own copies, and a second delete answers 404.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.campaignTemplates.deleteCampaignTemplate({
    accountId: "00000000-0000-0000-0000-000000000000",
    templateId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type SuccessResponse
} catch (err) {
  // TODO: Handle 'err' of type CampaignTemplates.DeleteCampaignTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.campaignTemplates
  .deleteCampaignTemplate({
    accountId: "00000000-0000-0000-0000-000000000000",
    templateId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SuccessResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>templateId</code> | <code>string</code> | Campaign template ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.campaignTemplates.deleteCampaignTemplate(request)`

- **OnSuccess**: <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: throws <code>[CampaignTemplates.DeleteCampaignTemplateError](src/resources/campaign-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.campaignTemplates.deleteCampaignTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SuccessResponse, CampaignTemplates.DeleteCampaignTemplateError&gt;</code>, with `result.value` of type <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCampaignTemplate(request: CampaignTemplates.GetCampaignTemplateRequest, options?: RequestOptions): ApiPromise&lt;CampaignTemplate, CampaignTemplates.GetCampaignTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns one of the account's campaign templates with its content. A
transactional template's ID is not addressable here and answers 404.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.campaignTemplates.getCampaignTemplate({
    accountId: "00000000-0000-0000-0000-000000000000",
    templateId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type CampaignTemplate
} catch (err) {
  // TODO: Handle 'err' of type CampaignTemplates.GetCampaignTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.campaignTemplates
  .getCampaignTemplate({
    accountId: "00000000-0000-0000-0000-000000000000",
    templateId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CampaignTemplate
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>templateId</code> | <code>string</code> | Campaign template ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.campaignTemplates.getCampaignTemplate(request)`

- **OnSuccess**: <code>[CampaignTemplate](src/models/campaign-template.ts)</code>
- **OnError**: throws <code>[CampaignTemplates.GetCampaignTemplateError](src/resources/campaign-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.campaignTemplates.getCampaignTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CampaignTemplate, CampaignTemplates.GetCampaignTemplateError&gt;</code>, with `result.value` of type <code>[CampaignTemplate](src/models/campaign-template.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCampaignTemplates(request: CampaignTemplates.ListCampaignTemplatesRequest, options?: RequestOptions): ApiPromise&lt;PaginatedCampaignTemplatesResponse, CampaignTemplates.ListCampaignTemplatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a cursor-paginated list of the account's campaign templates,
newest first. Transactional templates are a different resource and
never appear here. Each campaign template is listed without its
`content`; Get Campaign Template returns it.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.campaignTemplates.listCampaignTemplates({
    accountId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type PaginatedCampaignTemplatesResponse
} catch (err) {
  // TODO: Handle 'err' of type CampaignTemplates.ListCampaignTemplatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.campaignTemplates
  .listCampaignTemplates({ accountId: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PaginatedCampaignTemplatesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>limit?</code> | <code>number</code> | Maximum number of items to return (1-100)<br>**Default**: 100 |
| <code>after?</code> | <code>string</code> | Pagination cursor for the next page. Provide the value from `next_cursor` in the response. |
| <code>before?</code> | <code>string</code> | Pagination cursor for the previous page. Provide the value from `previous_cursor` in the response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.campaignTemplates.listCampaignTemplates(request)`

- **OnSuccess**: <code>[PaginatedCampaignTemplatesResponse](src/models/paginated-campaign-templates-response.ts)</code>
- **OnError**: throws <code>[CampaignTemplates.ListCampaignTemplatesError](src/resources/campaign-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.campaignTemplates.listCampaignTemplates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PaginatedCampaignTemplatesResponse, CampaignTemplates.ListCampaignTemplatesError&gt;</code>, with `result.value` of type <code>[PaginatedCampaignTemplatesResponse](src/models/paginated-campaign-templates-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCampaignTemplate(request: CampaignTemplates.UpdateCampaignTemplateRequestParams, options?: RequestOptions): ApiPromise&lt;CampaignTemplate, CampaignTemplates.UpdateCampaignTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes a campaign template's name, its content, or both. A field the
request leaves out is neither changed nor checked. The change applies
at once; campaigns already made from the template keep their own
copies. A name or content equal to the stored one changes nothing, so
the same request can be repeated safely. The editor never changes.

The design of a `simple` campaign template can be changed only in the
dashboard: send only `content.text` for one. A design saved later in
the dashboard, also from an editor opened before this request,
replaces the design this request wrote.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.campaignTemplates.updateCampaignTemplate({
    accountId: "00000000-0000-0000-0000-000000000000",
    templateId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: {},
  });
  // TODO: Handle 'response' of type CampaignTemplate
} catch (err) {
  // TODO: Handle 'err' of type CampaignTemplates.UpdateCampaignTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.campaignTemplates
  .updateCampaignTemplate({
    accountId: "00000000-0000-0000-0000-000000000000",
    templateId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: {},
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CampaignTemplate
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>templateId</code> | <code>string</code> | Campaign template ID |
| <code>idempotencyKey?</code> | <code>string</code> | Optional idempotency key for safe request retries. Must be a unique string for each logical request.<br>An identical request with a completed stored outcome returns the original status and body. An in-progress<br>execution returns 409, a changed method/path/body returns 422, and a released 5xx execution may run again.<br>Keys for non-secret responses expire after 24 hours. API-key create responses include a one-time `secret_key`,<br>so successful encrypted replay responses for those operations expire after 5 minutes. |
| <code>body</code> | <code>[UpdateCampaignTemplateRequest](src/models/update-campaign-template-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.campaignTemplates.updateCampaignTemplate(request)`

- **OnSuccess**: <code>[CampaignTemplate](src/models/campaign-template.ts)</code>
- **OnError**: throws <code>[CampaignTemplates.UpdateCampaignTemplateError](src/resources/campaign-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.campaignTemplates.updateCampaignTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CampaignTemplate, CampaignTemplates.UpdateCampaignTemplateError&gt;</code>, with `result.value` of type <code>[CampaignTemplate](src/models/campaign-template.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Campaigns

> Source: [Campaigns](src/resources/campaigns.ts)

<details>
<summary><code>createCampaign(request: Campaigns.CreateCampaignRequestParams, options?: RequestOptions): ApiPromise&lt;Campaign, Campaigns.CreateCampaignError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a draft marketing campaign. Every field but `name` is
optional and can be set later with Update Campaign; the campaign
answers its `issues` until it is ready to send.

The design comes from `content` (`content.mjml` makes an `advanced`
design and `content.html` an `html` one), from an `editor` alone (an
empty design the dashboard's editor opens), or from a campaign
template named by `template_id`, which the campaign copies. MJML is
compiled in strict mode, and HTML must use full `https://` URLs for
its images and stylesheets: the API cannot upload files.

The subject, preview text, sender and reply-to are checked by the
rules of the dashboard, and their refusals use the dashboard's
sentences.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.campaigns.createCampaign({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { name: "some example string" },
  });
  // TODO: Handle 'response' of type Campaign
} catch (err) {
  // TODO: Handle 'err' of type Campaigns.CreateCampaignError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.campaigns
  .createCampaign({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { name: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Campaign
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>idempotencyKey?</code> | <code>string</code> | Optional idempotency key for safe request retries. Must be a unique string for each logical request.<br>An identical request with a completed stored outcome returns the original status and body. An in-progress<br>execution returns 409, a changed method/path/body returns 422, and a released 5xx execution may run again.<br>Keys for non-secret responses expire after 24 hours. API-key create responses include a one-time `secret_key`,<br>so successful encrypted replay responses for those operations expire after 5 minutes. |
| <code>body</code> | <code>[CreateCampaignRequest](src/models/create-campaign-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.campaigns.createCampaign(request)`

- **OnSuccess**: <code>[Campaign](src/models/campaign.ts)</code>
- **OnError**: throws <code>[Campaigns.CreateCampaignError](src/resources/campaigns.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.campaigns.createCampaign(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Campaign, Campaigns.CreateCampaignError&gt;</code>, with `result.value` of type <code>[Campaign](src/models/campaign.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCampaign(request: Campaigns.DeleteCampaignRequest, options?: RequestOptions): ApiPromise&lt;SuccessResponse, Campaigns.DeleteCampaignError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a draft campaign with its design and its list choices. A
campaign that is not a draft cannot be deleted, and a second delete
answers 404.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.campaigns.deleteCampaign({
    accountId: "00000000-0000-0000-0000-000000000000",
    campaignId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type SuccessResponse
} catch (err) {
  // TODO: Handle 'err' of type Campaigns.DeleteCampaignError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.campaigns
  .deleteCampaign({
    accountId: "00000000-0000-0000-0000-000000000000",
    campaignId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SuccessResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>campaignId</code> | <code>string</code> | Campaign ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.campaigns.deleteCampaign(request)`

- **OnSuccess**: <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: throws <code>[Campaigns.DeleteCampaignError](src/resources/campaigns.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.campaigns.deleteCampaign(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SuccessResponse, Campaigns.DeleteCampaignError&gt;</code>, with `result.value` of type <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>duplicateCampaign(request: Campaigns.DuplicateCampaignRequestParams, options?: RequestOptions): ApiPromise&lt;Campaign, Campaigns.DuplicateCampaignError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Makes a new draft from a campaign in any status: a copy of its
design, its subject, preview text, sender and reply-to address, and
its lists that still exist, in the same order. The copy's design is
its own.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.campaigns.duplicateCampaign({
    accountId: "00000000-0000-0000-0000-000000000000",
    campaignId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
  });
  // TODO: Handle 'response' of type Campaign
} catch (err) {
  // TODO: Handle 'err' of type Campaigns.DuplicateCampaignError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.campaigns
  .duplicateCampaign({
    accountId: "00000000-0000-0000-0000-000000000000",
    campaignId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Campaign
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>campaignId</code> | <code>string</code> | Campaign ID |
| <code>idempotencyKey?</code> | <code>string</code> | Optional idempotency key for safe request retries. Must be a unique string for each logical request.<br>An identical request with a completed stored outcome returns the original status and body. An in-progress<br>execution returns 409, a changed method/path/body returns 422, and a released 5xx execution may run again.<br>Keys for non-secret responses expire after 24 hours. API-key create responses include a one-time `secret_key`,<br>so successful encrypted replay responses for those operations expire after 5 minutes. |
| <code>body?</code> | <code>[DuplicateCampaignRequest](src/models/duplicate-campaign-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.campaigns.duplicateCampaign(request)`

- **OnSuccess**: <code>[Campaign](src/models/campaign.ts)</code>
- **OnError**: throws <code>[Campaigns.DuplicateCampaignError](src/resources/campaigns.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.campaigns.duplicateCampaign(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Campaign, Campaigns.DuplicateCampaignError&gt;</code>, with `result.value` of type <code>[Campaign](src/models/campaign.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCampaign(request: Campaigns.GetCampaignRequest, options?: RequestOptions): ApiPromise&lt;Campaign, Campaigns.GetCampaignError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns one of the account's campaigns with its lists, its content
and, for a draft, the issues that keep it from being sent.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.campaigns.getCampaign({
    accountId: "00000000-0000-0000-0000-000000000000",
    campaignId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type Campaign
} catch (err) {
  // TODO: Handle 'err' of type Campaigns.GetCampaignError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.campaigns
  .getCampaign({
    accountId: "00000000-0000-0000-0000-000000000000",
    campaignId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Campaign
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>campaignId</code> | <code>string</code> | Campaign ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.campaigns.getCampaign(request)`

- **OnSuccess**: <code>[Campaign](src/models/campaign.ts)</code>
- **OnError**: throws <code>[Campaigns.GetCampaignError](src/resources/campaigns.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.campaigns.getCampaign(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Campaign, Campaigns.GetCampaignError&gt;</code>, with `result.value` of type <code>[Campaign](src/models/campaign.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCampaignStats(request: Campaigns.GetCampaignStatsRequest, options?: RequestOptions): ApiPromise&lt;CampaignStats, Campaigns.GetCampaignStatsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the numbers of a campaign: its live counters, its stored
report and the rates from both, the numbers the dashboard's report
shows. The stored report is recounted from time to time; a request
that finds it missing or old asks for a recount and answers what is
stored.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.campaigns.getCampaignStats({
    accountId: "00000000-0000-0000-0000-000000000000",
    campaignId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type CampaignStats
} catch (err) {
  // TODO: Handle 'err' of type Campaigns.GetCampaignStatsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.campaigns
  .getCampaignStats({
    accountId: "00000000-0000-0000-0000-000000000000",
    campaignId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CampaignStats
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>campaignId</code> | <code>string</code> | Campaign ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.campaigns.getCampaignStats(request)`

- **OnSuccess**: <code>[CampaignStats](src/models/campaign-stats.ts)</code>
- **OnError**: throws <code>[Campaigns.GetCampaignStatsError](src/resources/campaigns.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.campaigns.getCampaignStats(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CampaignStats, Campaigns.GetCampaignStatsError&gt;</code>, with `result.value` of type <code>[CampaignStats](src/models/campaign-stats.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCampaignRecipients(request: Campaigns.ListCampaignRecipientsRequest, options?: RequestOptions): ApiPromise&lt;PaginatedCampaignRecipientsResponse, Campaigns.ListCampaignRecipientsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a cursor-paginated list of a campaign's recipients in one
status or with one bounce classification, by contact ID, the highest
first. Send exactly one of `status` and `bounce_classification`.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.campaigns.listCampaignRecipients({
    accountId: "00000000-0000-0000-0000-000000000000",
    campaignId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type PaginatedCampaignRecipientsResponse
} catch (err) {
  // TODO: Handle 'err' of type Campaigns.ListCampaignRecipientsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.campaigns
  .listCampaignRecipients({
    accountId: "00000000-0000-0000-0000-000000000000",
    campaignId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PaginatedCampaignRecipientsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>campaignId</code> | <code>string</code> | Campaign ID |
| <code>status?</code> | <code>string</code> | A status as a key of the stats' `by_status` names it, such as `Queued`, `Delivered` or `Administratively Bounced`. |
| <code>bounceClassification?</code> | <code>string</code> | A key of the stats' `by_bounce_classification`, except `Unknown`, which has no recipient page. |
| <code>limit?</code> | <code>number</code> | Maximum number of items to return (1-100)<br>**Default**: 100 |
| <code>after?</code> | <code>string</code> | Pagination cursor for the next page. Provide the value from `next_cursor` in the response. |
| <code>before?</code> | <code>string</code> | Pagination cursor for the previous page. Provide the value from `previous_cursor` in the response. An empty page past the last recipient has no `previous_cursor`; read the first page with no cursor. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.campaigns.listCampaignRecipients(request)`

- **OnSuccess**: <code>[PaginatedCampaignRecipientsResponse](src/models/paginated-campaign-recipients-response.ts)</code>
- **OnError**: throws <code>[Campaigns.ListCampaignRecipientsError](src/resources/campaigns.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.campaigns.listCampaignRecipients(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PaginatedCampaignRecipientsResponse, Campaigns.ListCampaignRecipientsError&gt;</code>, with `result.value` of type <code>[PaginatedCampaignRecipientsResponse](src/models/paginated-campaign-recipients-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCampaigns(request: Campaigns.ListCampaignsRequest, options?: RequestOptions): ApiPromise&lt;PaginatedCampaignsResponse, Campaigns.ListCampaignsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a cursor-paginated list of the account's marketing campaigns,
newest first. Each campaign is listed without its lists, content and
issues; Get Campaign returns them.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.campaigns.listCampaigns({
    accountId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type PaginatedCampaignsResponse
} catch (err) {
  // TODO: Handle 'err' of type Campaigns.ListCampaignsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.campaigns
  .listCampaigns({ accountId: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PaginatedCampaignsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>status?</code> | <code>[CampaignStatus](src/models/campaign-status.ts)</code> | Only campaigns in this status. |
| <code>limit?</code> | <code>number</code> | Maximum number of items to return (1-100)<br>**Default**: 100 |
| <code>after?</code> | <code>string</code> | Pagination cursor for the next page. Provide the value from `next_cursor` in the response. |
| <code>before?</code> | <code>string</code> | Pagination cursor for the previous page. Provide the value from `previous_cursor` in the response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.campaigns.listCampaigns(request)`

- **OnSuccess**: <code>[PaginatedCampaignsResponse](src/models/paginated-campaigns-response.ts)</code>
- **OnError**: throws <code>[Campaigns.ListCampaignsError](src/resources/campaigns.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.campaigns.listCampaigns(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PaginatedCampaignsResponse, Campaigns.ListCampaignsError&gt;</code>, with `result.value` of type <code>[PaginatedCampaignsResponse](src/models/paginated-campaigns-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>sendCampaign(request: Campaigns.SendCampaignRequestParams, options?: RequestOptions): ApiPromise&lt;CampaignSend, Campaigns.SendCampaignError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sends a draft campaign now, or at `send_at`. A campaign with any
issue is refused with the issues. The send then checks what would
stop the campaign at its send time: its sender domain must still be
verified and not paused, the account must be able to send, and its
lists must have subscribed contacts. For a send at a later time, a
block that a payment or the next billing period can clear is a
warning instead of a refusal.

The campaign moves to `validating` and goes through the same list
validation and review as a send from the dashboard, which move it on
from there. Read `status` and `status_reason` with Get Campaign. To
change the send time, unschedule the campaign and send it again.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.campaigns.sendCampaign({
    accountId: "00000000-0000-0000-0000-000000000000",
    campaignId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
  });
  // TODO: Handle 'response' of type CampaignSend
} catch (err) {
  // TODO: Handle 'err' of type Campaigns.SendCampaignError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.campaigns
  .sendCampaign({
    accountId: "00000000-0000-0000-0000-000000000000",
    campaignId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CampaignSend
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>campaignId</code> | <code>string</code> | Campaign ID |
| <code>idempotencyKey?</code> | <code>string</code> | Optional idempotency key for safe request retries. Must be a unique string for each logical request.<br>An identical request with a completed stored outcome returns the original status and body. An in-progress<br>execution returns 409, a changed method/path/body returns 422, and a released 5xx execution may run again.<br>Keys for non-secret responses expire after 24 hours. API-key create responses include a one-time `secret_key`,<br>so successful encrypted replay responses for those operations expire after 5 minutes. |
| <code>body?</code> | <code>[SendCampaignRequest](src/models/send-campaign-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.campaigns.sendCampaign(request)`

- **OnSuccess**: <code>[CampaignSend](src/models/campaign-send.ts)</code>
- **OnError**: throws <code>[Campaigns.SendCampaignError](src/resources/campaigns.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.campaigns.sendCampaign(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CampaignSend, Campaigns.SendCampaignError&gt;</code>, with `result.value` of type <code>[CampaignSend](src/models/campaign-send.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>testCampaign(request: Campaigns.TestCampaignRequestParams, options?: RequestOptions): ApiPromise&lt;CampaignTest, Campaigns.TestCampaignError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sends a test of a draft campaign to up to 5 addresses. Each address
gets the design with placeholders for the contact's fields; its
links lead to a contact that does not exist. A campaign with any
issue but `unsubscribe_link_missing` is refused with the issues.

An account can send 50 test emails per day (UTC), counted per
address, from the API and the dashboard together. An address the
mail server refused still counts; a test that sent nothing (502)
does not.

With an `Idempotency-Key`, a 2xx answer is stored and replayed, so a
retry with the same key sends nothing again. Unlike other
operations, a 4xx answer is not stored: it releases the key, so a
retry with the same key, for example after the daily limit resets,
is answered afresh.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.campaigns.testCampaign({
    accountId: "00000000-0000-0000-0000-000000000000",
    campaignId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { to: ["some example string"] },
  });
  // TODO: Handle 'response' of type CampaignTest
} catch (err) {
  // TODO: Handle 'err' of type Campaigns.TestCampaignError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.campaigns
  .testCampaign({
    accountId: "00000000-0000-0000-0000-000000000000",
    campaignId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { to: ["some example string"] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CampaignTest
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>campaignId</code> | <code>string</code> | Campaign ID |
| <code>idempotencyKey?</code> | <code>string</code> | Optional idempotency key for safe request retries. Must be a unique string for each logical request.<br>An identical request with a completed stored outcome returns the original status and body. An in-progress<br>execution returns 409, a changed method/path/body returns 422, and a released 5xx execution may run again.<br>Keys for non-secret responses expire after 24 hours. API-key create responses include a one-time `secret_key`,<br>so successful encrypted replay responses for those operations expire after 5 minutes. |
| <code>body</code> | <code>[TestCampaignRequest](src/models/test-campaign-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.campaigns.testCampaign(request)`

- **OnSuccess**: <code>[CampaignTest](src/models/campaign-test.ts)</code>
- **OnError**: throws <code>[Campaigns.TestCampaignError](src/resources/campaigns.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.campaigns.testCampaign(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CampaignTest, Campaigns.TestCampaignError&gt;</code>, with `result.value` of type <code>[CampaignTest](src/models/campaign-test.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>unscheduleCampaign(request: Campaigns.UnscheduleCampaignRequest, options?: RequestOptions): ApiPromise&lt;Campaign, Campaigns.UnscheduleCampaignError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a `validating` or `scheduled` campaign to `draft`: it cancels
the list validation that runs, or the scheduled send. A campaign that
has queued mail, or that is in any other status, cannot be
unscheduled. The request takes no body.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.campaigns.unscheduleCampaign({
    accountId: "00000000-0000-0000-0000-000000000000",
    campaignId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
  });
  // TODO: Handle 'response' of type Campaign
} catch (err) {
  // TODO: Handle 'err' of type Campaigns.UnscheduleCampaignError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.campaigns
  .unscheduleCampaign({
    accountId: "00000000-0000-0000-0000-000000000000",
    campaignId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Campaign
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>campaignId</code> | <code>string</code> | Campaign ID |
| <code>idempotencyKey?</code> | <code>string</code> | Optional idempotency key for safe request retries. Must be a unique string for each logical request.<br>An identical request with a completed stored outcome returns the original status and body. An in-progress<br>execution returns 409, a changed method/path/body returns 422, and a released 5xx execution may run again.<br>Keys for non-secret responses expire after 24 hours. API-key create responses include a one-time `secret_key`,<br>so successful encrypted replay responses for those operations expire after 5 minutes. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.campaigns.unscheduleCampaign(request)`

- **OnSuccess**: <code>[Campaign](src/models/campaign.ts)</code>
- **OnError**: throws <code>[Campaigns.UnscheduleCampaignError](src/resources/campaigns.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.campaigns.unscheduleCampaign(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Campaign, Campaigns.UnscheduleCampaignError&gt;</code>, with `result.value` of type <code>[Campaign](src/models/campaign.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCampaign(request: Campaigns.UpdateCampaignRequestParams, options?: RequestOptions): ApiPromise&lt;Campaign, Campaigns.UpdateCampaignError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes a draft campaign. A field the request leaves out is neither
changed nor checked, and `null` clears `subject`, `preheader`, `from`
and `reply_to`. A campaign that is not a draft cannot be changed.

The change waits for any other change of the same campaign, from the
dashboard or the API, and a send that starts after it reads it. The
design of a `simple` campaign can be changed only in the dashboard:
send only `content.text` for one. Between this request and a
dashboard editor open on the same campaign, the later design save
wins.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.campaigns.updateCampaign({
    accountId: "00000000-0000-0000-0000-000000000000",
    campaignId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: {},
  });
  // TODO: Handle 'response' of type Campaign
} catch (err) {
  // TODO: Handle 'err' of type Campaigns.UpdateCampaignError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.campaigns
  .updateCampaign({
    accountId: "00000000-0000-0000-0000-000000000000",
    campaignId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: {},
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Campaign
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>campaignId</code> | <code>string</code> | Campaign ID |
| <code>idempotencyKey?</code> | <code>string</code> | Optional idempotency key for safe request retries. Must be a unique string for each logical request.<br>An identical request with a completed stored outcome returns the original status and body. An in-progress<br>execution returns 409, a changed method/path/body returns 422, and a released 5xx execution may run again.<br>Keys for non-secret responses expire after 24 hours. API-key create responses include a one-time `secret_key`,<br>so successful encrypted replay responses for those operations expire after 5 minutes. |
| <code>body</code> | <code>[UpdateCampaignRequest](src/models/update-campaign-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.campaigns.updateCampaign(request)`

- **OnSuccess**: <code>[Campaign](src/models/campaign.ts)</code>
- **OnError**: throws <code>[Campaigns.UpdateCampaignError](src/resources/campaigns.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.campaigns.updateCampaign(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Campaign, Campaigns.UpdateCampaignError&gt;</code>, with `result.value` of type <code>[Campaign](src/models/campaign.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Contacts

> Source: [Contacts](src/resources/contacts.ts)

<details>
<summary><code>batchUpsertContacts(request: Contacts.BatchUpsertContactsRequestParams, options?: RequestOptions): ApiPromise&lt;BatchUpsertContactsResponse, Contacts.BatchUpsertContactsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Synchronously creates or updates one through 1,000 account-global
contacts. Duplicate normalized emails all fail without application;
deterministic record failures do not block valid records. Successful
effects and the optional idempotency replay response commit atomically
and use the ordinary 24-hour replay window. Malformed, empty, and
over-cap request 400s are also deterministic and replayable. Reusing a
key with a different method, resolved path, or semantic JSON payload
returns 422. An identical keyed request replays the same status and a
semantically equivalent JSON response.

Measured pacing guidance: batch size is a cap, not a throughput target.
Measure end-to-end latency with representative data, submit the next
synchronous batch only after the previous response, and reduce batch
size or pace requests when latency grows. Honor 429 responses before
continuing; the API makes no fixed throughput guarantee.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.batchUpsertContacts({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { data: [{ email: "user@example.com" }] },
  });
  // TODO: Handle 'response' of type BatchUpsertContactsResponse
} catch (err) {
  // TODO: Handle 'err' of type Contacts.BatchUpsertContactsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts
  .batchUpsertContacts({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { data: [{ email: "user@example.com" }] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchUpsertContactsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | - |
| <code>idempotencyKey?</code> | <code>string</code> | Optional idempotency key for safe request retries. Must be a unique string for each logical request.<br>An identical request with a completed stored outcome returns the original status and body. An in-progress<br>execution returns 409, a changed method/path/body returns 422, and a released 5xx execution may run again.<br>Keys for non-secret responses expire after 24 hours. API-key create responses include a one-time `secret_key`,<br>so successful encrypted replay responses for those operations expire after 5 minutes. |
| <code>body</code> | <code>[BatchUpsertContactsRequest](src/models/batch-upsert-contacts-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.batchUpsertContacts(request)`

- **OnSuccess**: <code>[BatchUpsertContactsResponse](src/models/batch-upsert-contacts-response.ts)</code>
- **OnError**: throws <code>[Contacts.BatchUpsertContactsError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.batchUpsertContacts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchUpsertContactsResponse, Contacts.BatchUpsertContactsError&gt;</code>, with `result.value` of type <code>[BatchUpsertContactsResponse](src/models/batch-upsert-contacts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createContact(request: Contacts.CreateContactRequestParams, options?: RequestOptions): ApiPromise&lt;Contact, Contacts.CreateContactError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates one account-global contact with no list membership. Email is
trimmed and lowercased. Writable attributes must match the account's
dashboard-managed definitions; validation, membership, and activity
fields are response-only. The contact cannot be campaign-targeted until
it is added to a list with the Lists endpoints. This operation does not
read or change suppression records.

The optional `Idempotency-Key` follows the ordinary 24-hour v2 replay contract.
Successful 201, controller-produced deterministic 400, and duplicate
contact 409 outcomes are stored for 24 hours. An identical request
replays the same status and semantically equivalent JSON body with
`Idempotent-Replayed: true`. Authentication, authorization, rate-limit,
payload-mismatch, and server-error responses are not stored. Reusing
the key with a different method, resolved path, or semantic JSON payload
returns 422.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.createContact({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { email: "user@example.com" },
  });
  // TODO: Handle 'response' of type Contact
} catch (err) {
  // TODO: Handle 'err' of type Contacts.CreateContactError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts
  .createContact({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { email: "user@example.com" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Contact
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>idempotencyKey?</code> | <code>string</code> | Optional idempotency key for safe request retries. Must be a unique string for each logical request.<br>An identical request with a completed stored outcome returns the original status and body. An in-progress<br>execution returns 409, a changed method/path/body returns 422, and a released 5xx execution may run again.<br>Keys for non-secret responses expire after 24 hours. API-key create responses include a one-time `secret_key`,<br>so successful encrypted replay responses for those operations expire after 5 minutes. |
| <code>body</code> | <code>[CreateContactRequest](src/models/create-contact-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.createContact(request)`

- **OnSuccess**: <code>[Contact](src/models/contact.ts)</code>
- **OnError**: throws <code>[Contacts.CreateContactError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.createContact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Contact, Contacts.CreateContactError&gt;</code>, with `result.value` of type <code>[Contact](src/models/contact.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteContact(request: Contacts.DeleteContactRequest, options?: RequestOptions): ApiPromise&lt;SuccessResponse, Contacts.DeleteContactError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Permanently deletes one account-scoped contact. UUID-shaped path values
resolve by ID; all other values resolve by trimmed, lowercased email;
email identifiers must be percent-encoded exactly once as URL path
segments.

This is destructive history removal. Running and paused workflow
instances and their active jobs are cancelled, while the cancelled
workflow rows and events remain for audit. The contact and its
unsubscribe record, list memberships, campaign-recipient records, opens,
and clicks are permanently removed by cascades. Complaint, permanent,
and protected suppressions remain byte-for-byte unchanged. Prefer unsubscribe over
delete when the intent is only to prevent marketing delivery.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.deleteContact({
    accountId: "00000000-0000-0000-0000-000000000000",
    idOrEmail: "some example string",
  });
  // TODO: Handle 'response' of type SuccessResponse
} catch (err) {
  // TODO: Handle 'err' of type Contacts.DeleteContactError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts
  .deleteContact({ accountId: "00000000-0000-0000-0000-000000000000", idOrEmail: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SuccessResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>idOrEmail</code> | <code>string</code> | Contact UUID or email address. Percent-encode an email exactly once<br>as a path segment; SDK callers pass the raw email value. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.deleteContact(request)`

- **OnSuccess**: <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: throws <code>[Contacts.DeleteContactError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.deleteContact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SuccessResponse, Contacts.DeleteContactError&gt;</code>, with `result.value` of type <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContact(request: Contacts.GetContactRequest, options?: RequestOptions): ApiPromise&lt;Contact, Contacts.GetContactError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns one account-scoped contact. UUID-shaped values resolve by ID;
all other values resolve by trimmed, lowercased email. Email identifiers
must be percent-encoded exactly once as URL path segments; pass a raw
email to SDKs, including addresses such as `user+tag@example.com`.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.getContact({
    accountId: "00000000-0000-0000-0000-000000000000",
    idOrEmail: "some example string",
  });
  // TODO: Handle 'response' of type Contact
} catch (err) {
  // TODO: Handle 'err' of type Contacts.GetContactError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts
  .getContact({ accountId: "00000000-0000-0000-0000-000000000000", idOrEmail: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Contact
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>idOrEmail</code> | <code>string</code> | Contact UUID or email address. Percent-encode an email exactly once<br>as a path segment; SDK callers pass the raw email value. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.getContact(request)`

- **OnSuccess**: <code>[Contact](src/models/contact.ts)</code>
- **OnError**: throws <code>[Contacts.GetContactError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.getContact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Contact, Contacts.GetContactError&gt;</code>, with `result.value` of type <code>[Contact](src/models/contact.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContacts(request: Contacts.GetContactsRequest, options?: RequestOptions): ApiPromise&lt;PaginatedContactsResponse, Contacts.GetContactsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns account-global contacts in newest-first `(created_at, id)` order.
`after` and `before` are mutually exclusive. Attribute values are
recursive legacy JSON; they are intentionally broader than canonical
values accepted by contact writes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.getContacts({ accountId: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type PaginatedContactsResponse
} catch (err) {
  // TODO: Handle 'err' of type Contacts.GetContactsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts
  .getContacts({ accountId: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PaginatedContactsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>limit?</code> | <code>number</code> | Maximum number of contacts to return<br>**Default**: 100 |
| <code>after?</code> | <code>string</code> | Cursor for the next page; cannot be combined with `before` |
| <code>before?</code> | <code>string</code> | Cursor for the previous page; cannot be combined with `after` |
| <code>email?</code> | <code>string</code> | Normalized exact email filter |
| <code>status?</code> | <code>[Status](src/models/status.ts)</code> | Contact status filter |
| <code>subscribed?</code> | <code>boolean</code> | Filter by global subscription state |
| <code>fromTime?</code> | <code>Date</code> (date-time) | Include contacts created at or after this RFC3339 time |
| <code>toTime?</code> | <code>Date</code> (date-time) | Include contacts created at or before this RFC3339 time |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.getContacts(request)`

- **OnSuccess**: <code>[PaginatedContactsResponse](src/models/paginated-contacts-response.ts)</code>
- **OnError**: throws <code>[Contacts.GetContactsError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.getContacts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PaginatedContactsResponse, Contacts.GetContactsError&gt;</code>, with `result.value` of type <code>[PaginatedContactsResponse](src/models/paginated-contacts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateContact(request: Contacts.UpdateContactRequestParams, options?: RequestOptions): ApiPromise&lt;Contact, Contacts.UpdateContactError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Partially updates one account-scoped contact. UUID-shaped path values
resolve by ID; all other values resolve by trimmed, lowercased email.
Email identifiers must be percent-encoded exactly once as URL path
segments. A null attribute member deletes that key; the other writable
values remain canonical and dashboard-definition driven. Subscription
changes are independent of suppression records.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.updateContact({
    accountId: "00000000-0000-0000-0000-000000000000",
    idOrEmail: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type Contact
} catch (err) {
  // TODO: Handle 'err' of type Contacts.UpdateContactError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts
  .updateContact({
    accountId: "00000000-0000-0000-0000-000000000000",
    idOrEmail: "some example string",
    body: {},
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Contact
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>idOrEmail</code> | <code>string</code> | Contact UUID or email address. Percent-encode an email exactly once<br>as a path segment; SDK callers pass the raw email value. |
| <code>body</code> | <code>[UpdateContactRequest](src/models/update-contact-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.updateContact(request)`

- **OnSuccess**: <code>[Contact](src/models/contact.ts)</code>
- **OnError**: throws <code>[Contacts.UpdateContactError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.updateContact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Contact, Contacts.UpdateContactError&gt;</code>, with `result.value` of type <code>[Contact](src/models/contact.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Domains

> Source: [Domains](src/resources/domains.ts)

<details>
<summary><code>checkDomainDns(request: Domains.CheckDomainDnsRequest, options?: RequestOptions): ApiPromise&lt;Domain, Domains.CheckDomainDnsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Triggers a DNS validation check for the domain. If the domain was checked within the last 60 seconds, the cached validation result is returned instead of performing a fresh lookup.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domains.checkDomainDns({
    accountId: "00000000-0000-0000-0000-000000000000",
    domain: "example.com",
  });
  // TODO: Handle 'response' of type Domain
} catch (err) {
  // TODO: Handle 'err' of type Domains.CheckDomainDnsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domains
  .checkDomainDns({ accountId: "00000000-0000-0000-0000-000000000000", domain: "example.com" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Domain
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>domain</code> | <code>string</code> | Domain name |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domains.checkDomainDns(request)`

- **OnSuccess**: <code>[Domain](src/models/domain.ts)</code>
- **OnError**: throws <code>[Domains.CheckDomainDnsError](src/resources/domains.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domains.checkDomainDns(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Domain, Domains.CheckDomainDnsError&gt;</code>, with `result.value` of type <code>[Domain](src/models/domain.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createDomain(request: Domains.CreateDomainRequestParams, options?: RequestOptions): ApiPromise&lt;Domain, Domains.CreateDomainError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new domain

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domains.createDomain({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { domain: "example.com" },
  });
  // TODO: Handle 'response' of type Domain
} catch (err) {
  // TODO: Handle 'err' of type Domains.CreateDomainError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domains
  .createDomain({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { domain: "example.com" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Domain
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>idempotencyKey?</code> | <code>string</code> | Optional idempotency key for safe request retries. Must be a unique string for each logical request.<br>An identical request with a completed stored outcome returns the original status and body. An in-progress<br>execution returns 409, a changed method/path/body returns 422, and a released 5xx execution may run again.<br>Keys for non-secret responses expire after 24 hours. API-key create responses include a one-time `secret_key`,<br>so successful encrypted replay responses for those operations expire after 5 minutes. |
| <code>body</code> | <code>[CreateDomainRequest](src/models/create-domain-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domains.createDomain(request)`

- **OnSuccess**: <code>[Domain](src/models/domain.ts)</code>
- **OnError**: throws <code>[Domains.CreateDomainError](src/resources/domains.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domains.createDomain(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Domain, Domains.CreateDomainError&gt;</code>, with `result.value` of type <code>[Domain](src/models/domain.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDomain(request: Domains.DeleteDomainRequest, options?: RequestOptions): ApiPromise&lt;SuccessResponse, Domains.DeleteDomainError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a domain

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domains.deleteDomain({
    accountId: "00000000-0000-0000-0000-000000000000",
    domain: "example.com",
  });
  // TODO: Handle 'response' of type SuccessResponse
} catch (err) {
  // TODO: Handle 'err' of type Domains.DeleteDomainError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domains
  .deleteDomain({ accountId: "00000000-0000-0000-0000-000000000000", domain: "example.com" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SuccessResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>domain</code> | <code>string</code> | Domain name |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domains.deleteDomain(request)`

- **OnSuccess**: <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: throws <code>[Domains.DeleteDomainError](src/resources/domains.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domains.deleteDomain(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SuccessResponse, Domains.DeleteDomainError&gt;</code>, with `result.value` of type <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDomain(request: Domains.GetDomainRequest, options?: RequestOptions): ApiPromise&lt;Domain, Domains.GetDomainError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a specific domain by name

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domains.getDomain({
    accountId: "00000000-0000-0000-0000-000000000000",
    domain: "example.com",
  });
  // TODO: Handle 'response' of type Domain
} catch (err) {
  // TODO: Handle 'err' of type Domains.GetDomainError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domains
  .getDomain({ accountId: "00000000-0000-0000-0000-000000000000", domain: "example.com" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Domain
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>domain</code> | <code>string</code> | Domain name |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domains.getDomain(request)`

- **OnSuccess**: <code>[Domain](src/models/domain.ts)</code>
- **OnError**: throws <code>[Domains.GetDomainError](src/resources/domains.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domains.getDomain(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Domain, Domains.GetDomainError&gt;</code>, with `result.value` of type <code>[Domain](src/models/domain.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDomains(request: Domains.GetDomainsRequest, options?: RequestOptions): ApiPromise&lt;PaginatedDomainsResponse, Domains.GetDomainsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of domains for the account

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domains.getDomains({ accountId: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type PaginatedDomainsResponse
} catch (err) {
  // TODO: Handle 'err' of type Domains.GetDomainsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domains
  .getDomains({ accountId: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PaginatedDomainsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>dnsValid?</code> | <code>boolean</code> | Filter results by DNS validation status |
| <code>sendingType?</code> | <code>[SendingTypeGetDomains](src/models/sending-type-get-domains.ts)</code> | Filter results by sending type |
| <code>limit?</code> | <code>number</code> | Maximum number of items to return (1-100)<br>**Default**: 100 |
| <code>after?</code> | <code>string</code> | Pagination cursor for the next page. Provide the value provided in `next_cursor` from the response. |
| <code>before?</code> | <code>string</code> | Pagination cursor for the previous page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domains.getDomains(request)`

- **OnSuccess**: <code>[PaginatedDomainsResponse](src/models/paginated-domains-response.ts)</code>
- **OnError**: throws <code>[Domains.GetDomainsError](src/resources/domains.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domains.getDomains(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PaginatedDomainsResponse, Domains.GetDomainsError&gt;</code>, with `result.value` of type <code>[PaginatedDomainsResponse](src/models/paginated-domains-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDomain(request: Domains.UpdateDomainRequestParams, options?: RequestOptions): ApiPromise&lt;Domain, Domains.UpdateDomainError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates DNS domain settings such as custom subdomains and DKIM rotation interval.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domains.updateDomain({
    accountId: "00000000-0000-0000-0000-000000000000",
    domain: "example.com",
    body: {},
  });
  // TODO: Handle 'response' of type Domain
} catch (err) {
  // TODO: Handle 'err' of type Domains.UpdateDomainError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domains
  .updateDomain({ accountId: "00000000-0000-0000-0000-000000000000", domain: "example.com", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Domain
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>domain</code> | <code>string</code> | Domain name |
| <code>body</code> | <code>[UpdateDomainRequest](src/models/update-domain-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domains.updateDomain(request)`

- **OnSuccess**: <code>[Domain](src/models/domain.ts)</code>
- **OnError**: throws <code>[Domains.UpdateDomainError](src/resources/domains.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domains.updateDomain(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Domain, Domains.UpdateDomainError&gt;</code>, with `result.value` of type <code>[Domain](src/models/domain.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## EmailApi

> Source: [EmailApi](src/resources/email-api.ts)

<details>
<summary><code>sendEmail(request: EmailApi.SendEmailRequest, options?: RequestOptions): ApiPromise&lt;SuccessfulResponse, EmailApi.SendEmailError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

You can send emails to up to 100 recipients using this API at the same time.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.emailApi.sendEmail({
    body: {
      from: { email: "some example string" },
      recipients: [{ email: "some example string" }],
      content: { subject: "some example string" },
    },
  });
  // TODO: Handle 'response' of type SuccessfulResponse
} catch (err) {
  // TODO: Handle 'err' of type EmailApi.SendEmailError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.emailApi
  .sendEmail({
    body: {
      from: { email: "some example string" },
      recipients: [{ email: "some example string" }],
      content: { subject: "some example string" },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SuccessfulResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[Email](src/models/email.ts)</code> | Email object. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.emailApi.sendEmail(request)`

- **OnSuccess**: <code>[SuccessfulResponse](src/models/successful-response.ts)</code>
- **OnError**: throws <code>[EmailApi.SendEmailError](src/resources/email-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.emailApi.sendEmail(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SuccessfulResponse, EmailApi.SendEmailError&gt;</code>, with `result.value` of type <code>[SuccessfulResponse](src/models/successful-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Lists

> Source: [Lists](src/resources/lists.ts)

<details>
<summary><code>batchAddListContacts(request: Lists.BatchAddListContactsRequestParams, options?: RequestOptions): ApiPromise&lt;BatchAddListContactsResponse, Lists.BatchAddListContactsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Synchronously adds one through 1,000 existing contacts to one list.
This operation only ever inserts: an entry whose membership already
exists is reported `already_member` and the stored row is left exactly
as it stands, whatever its status, so bulk work can never erase an
unsubscribe. A membership it creates is `confirmed`. No contact is
created, and an entry naming nobody in this account is reported
`not_found`.

One malformed entry does not cost the others their result. An entry is
reported `invalid` when it is not an object, names neither or both of
`email` and `id`, carries any other property, holds an `id` that is
not a string or not a UUID, or an `email` that is not a string or fails
the validation contact writes apply, or repeats an identifier another
entry already used. Duplicates are
counted on the normalized identifier, so `A@x.com` and `a@x.com` are
one identifier and both entries fail. A contact named twice by
different kinds of identifier is settled by payload order: the earliest
position that would create the membership takes `added`, and every
later one takes `already_member`. An unknown property beside `data` is
still a 400 for the whole request.

The memberships and the optional idempotency replay response commit
atomically and use the ordinary 24-hour replay window. Every status
this operation's handler produces is stored and replayable: the 200,
the 404 for a list that is not there, and each of the 400s below.
Reusing a key with a different method, resolved path, or semantic JSON
payload returns 422. An identical keyed request replays the same status
and a semantically equivalent JSON response.

Measured pacing guidance: batch size is a cap, not a throughput target.
Measure end-to-end latency with representative data, submit the next
synchronous batch only after the previous response, and reduce batch
size or pace requests when latency grows. Honor 429 responses before
continuing; the API makes no fixed throughput guarantee.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lists.batchAddListContacts({
    accountId: "00000000-0000-0000-0000-000000000000",
    listId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { data: [{}] },
  });
  // TODO: Handle 'response' of type BatchAddListContactsResponse
} catch (err) {
  // TODO: Handle 'err' of type Lists.BatchAddListContactsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lists
  .batchAddListContacts({
    accountId: "00000000-0000-0000-0000-000000000000",
    listId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { data: [{}] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchAddListContactsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>listId</code> | <code>string</code> | List ID |
| <code>idempotencyKey?</code> | <code>string</code> | Optional idempotency key for safe request retries. Must be a unique string for each logical request.<br>An identical request with a completed stored outcome returns the original status and body. An in-progress<br>execution returns 409, a changed method/path/body returns 422, and a released 5xx execution may run again.<br>Keys for non-secret responses expire after 24 hours. API-key create responses include a one-time `secret_key`,<br>so successful encrypted replay responses for those operations expire after 5 minutes. |
| <code>body</code> | <code>[BatchAddListContactsRequest](src/models/batch-add-list-contacts-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lists.batchAddListContacts(request)`

- **OnSuccess**: <code>[BatchAddListContactsResponse](src/models/batch-add-list-contacts-response.ts)</code>
- **OnError**: throws <code>[Lists.BatchAddListContactsError](src/resources/lists.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lists.batchAddListContacts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchAddListContactsResponse, Lists.BatchAddListContactsError&gt;</code>, with `result.value` of type <code>[BatchAddListContactsResponse](src/models/batch-add-list-contacts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createList(request: Lists.CreateListRequest, options?: RequestOptions): ApiPromise&lt;ContactList, Lists.CreateListError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates one list. Lists are static, private, and single opt-in, and
names are not unique within an account. A new list has no members, so
its `contact_count` is 0.

The optional `Idempotency-Key` follows the ordinary 24-hour v2 replay
contract. An identical request replays the same status and semantically
equivalent JSON body with `Idempotent-Replayed: true`. Reusing the key
with a different method, resolved path, or semantic JSON payload
returns 422.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lists.createList({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { name: "some example string" },
  });
  // TODO: Handle 'response' of type ContactList
} catch (err) {
  // TODO: Handle 'err' of type Lists.CreateListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lists
  .createList({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { name: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>idempotencyKey?</code> | <code>string</code> | Optional idempotency key for safe request retries. Must be a unique string for each logical request.<br>An identical request with a completed stored outcome returns the original status and body. An in-progress<br>execution returns 409, a changed method/path/body returns 422, and a released 5xx execution may run again.<br>Keys for non-secret responses expire after 24 hours. API-key create responses include a one-time `secret_key`,<br>so successful encrypted replay responses for those operations expire after 5 minutes. |
| <code>body</code> | <code>[CreateContactListRequest](src/models/create-contact-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lists.createList(request)`

- **OnSuccess**: <code>[ContactList](src/models/contact-list.ts)</code>
- **OnError**: throws <code>[Lists.CreateListError](src/resources/lists.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lists.createList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactList, Lists.CreateListError&gt;</code>, with `result.value` of type <code>[ContactList](src/models/contact-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteList(request: Lists.DeleteListRequest, options?: RequestOptions): ApiPromise&lt;SuccessResponse, Lists.DeleteListError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Soft-deletes one account-scoped list. The list stops being readable and
stops contributing recipients to any campaign, but every membership row
is kept, so deleting a list never discards the record that someone
unsubscribed from it or reported it as spam. Those memberships stop
being readable with the list: this list answers 404 afterwards, and it
no longer appears among a contact's lists.

Deleting a list that is already gone returns 404, so a client retrying
to convergence converges.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lists.deleteList({
    accountId: "00000000-0000-0000-0000-000000000000",
    listId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type SuccessResponse
} catch (err) {
  // TODO: Handle 'err' of type Lists.DeleteListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lists
  .deleteList({
    accountId: "00000000-0000-0000-0000-000000000000",
    listId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SuccessResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>listId</code> | <code>string</code> | List ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lists.deleteList(request)`

- **OnSuccess**: <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: throws <code>[Lists.DeleteListError](src/resources/lists.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lists.deleteList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SuccessResponse, Lists.DeleteListError&gt;</code>, with `result.value` of type <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteListContact(request: Lists.DeleteListContactRequest, options?: RequestOptions): ApiPromise&lt;SuccessResponse, Lists.DeleteListContactError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes one contact from one list. UUID-shaped path values resolve by
ID; all other values resolve by trimmed, lowercased email. Email
identifiers must be percent-encoded exactly once as URL path segments;
pass a raw email to SDKs, including addresses such as
`user+tag@example.com`.

This deletes the membership row, and with it any record that the
contact unsubscribed from this list, so re-adding them later is silent.
Prefer unsubscribe over delete when the intent is only to prevent
marketing delivery: `PUT` the same path with
`{"subscription_status": "unsubscribed"}` instead, which is reversible
and keeps the record. A `complained` membership, one whose contact
reported the list as spam, cannot be removed and returns 409, so the
contact cannot be added back as `confirmed`. Removing a membership that
is not there returns 404.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lists.deleteListContact({
    accountId: "00000000-0000-0000-0000-000000000000",
    listId: "00000000-0000-0000-0000-000000000000",
    idOrEmail: "some example string",
  });
  // TODO: Handle 'response' of type SuccessResponse
} catch (err) {
  // TODO: Handle 'err' of type Lists.DeleteListContactError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lists
  .deleteListContact({
    accountId: "00000000-0000-0000-0000-000000000000",
    listId: "00000000-0000-0000-0000-000000000000",
    idOrEmail: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SuccessResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>listId</code> | <code>string</code> | List ID |
| <code>idOrEmail</code> | <code>string</code> | Contact UUID or email address. Percent-encode an email exactly once<br>as a path segment; SDK callers pass the raw email value. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lists.deleteListContact(request)`

- **OnSuccess**: <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: throws <code>[Lists.DeleteListContactError](src/resources/lists.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lists.deleteListContact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SuccessResponse, Lists.DeleteListContactError&gt;</code>, with `result.value` of type <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContactLists(request: Lists.GetContactListsRequest, options?: RequestOptions): ApiPromise&lt;PaginatedListContactsResponse, Lists.GetContactListsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the lists one contact is on, newest first on the membership's
own `(created_at, id)`. Each item carries the membership with the list
embedded, and soft-deleted lists are excluded. This is the reverse of
`GET /v2/accounts/{account_id}/lists/{list_id}/contacts`, and the only
way to answer what one person is subscribed to without walking every
list. `after` and `before` are mutually exclusive.

UUID-shaped path values resolve by ID; all other values resolve by
trimmed, lowercased email. Email identifiers must be percent-encoded
exactly once as URL path segments; pass a raw email to SDKs, including
addresses such as `user+tag@example.com`.

To stop marketing mail to someone everywhere at once, `PUT
/v2/accounts/{account_id}/contacts/{id_or_email}` with
`{"unsubscribed": true}`; there is no remove-from-all-lists operation.
That is an account-wide verdict campaigns honour, and it does not
change any membership here: every row still reads back with the status
it holds, though the contact no longer counts toward any list's
`contact_count`. To record the decision on one list, `PUT` that
membership with `{"subscription_status": "unsubscribed"}`.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lists.getContactLists({
    accountId: "00000000-0000-0000-0000-000000000000",
    idOrEmail: "some example string",
  });
  // TODO: Handle 'response' of type PaginatedListContactsResponse
} catch (err) {
  // TODO: Handle 'err' of type Lists.GetContactListsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lists
  .getContactLists({ accountId: "00000000-0000-0000-0000-000000000000", idOrEmail: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PaginatedListContactsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>idOrEmail</code> | <code>string</code> | Contact UUID or email address. Percent-encode an email exactly once<br>as a path segment; SDK callers pass the raw email value. |
| <code>limit?</code> | <code>number</code> | Maximum number of memberships to return<br>**Default**: 100 |
| <code>after?</code> | <code>string</code> | Cursor for the next page; cannot be combined with `before` |
| <code>before?</code> | <code>string</code> | Cursor for the previous page; cannot be combined with `after` |
| <code>subscriptionStatus?</code> | <code>[SubscriptionStatusVariantIvzoyb](src/models/subscription-status-variant-ivzoyb.ts)</code> | Per-list consent filter |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lists.getContactLists(request)`

- **OnSuccess**: <code>[PaginatedListContactsResponse](src/models/paginated-list-contacts-response.ts)</code>
- **OnError**: throws <code>[Lists.GetContactListsError](src/resources/lists.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lists.getContactLists(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PaginatedListContactsResponse, Lists.GetContactListsError&gt;</code>, with `result.value` of type <code>[PaginatedListContactsResponse](src/models/paginated-list-contacts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getList(request: Lists.GetListRequest, options?: RequestOptions): ApiPromise&lt;ContactList, Lists.GetListError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns one account-scoped list, including `contact_count`.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lists.getList({
    accountId: "00000000-0000-0000-0000-000000000000",
    listId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type ContactList
} catch (err) {
  // TODO: Handle 'err' of type Lists.GetListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lists
  .getList({
    accountId: "00000000-0000-0000-0000-000000000000",
    listId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>listId</code> | <code>string</code> | List ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lists.getList(request)`

- **OnSuccess**: <code>[ContactList](src/models/contact-list.ts)</code>
- **OnError**: throws <code>[Lists.GetListError](src/resources/lists.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lists.getList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactList, Lists.GetListError&gt;</code>, with `result.value` of type <code>[ContactList](src/models/contact-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getListContacts(request: Lists.GetListContactsRequest, options?: RequestOptions): ApiPromise&lt;PaginatedListContactsResponse, Lists.GetListContactsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns one list's members, newest first on the membership's own
`(created_at, id)`. Each item carries the membership, its `contact_id`,
and the contact's normalized email; `include_contacts=true` embeds the
whole contact and additionally requires the `contacts:read` scope.
`after` and `before` are mutually exclusive.

`subscription_status=confirmed` answers who a campaign on this list can
reach, subject to the account-wide checks campaign initialization also
applies. The filter accepts `complained` as well, because such a
membership exists and must be findable even though no caller can write
that status.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lists.getListContacts({
    accountId: "00000000-0000-0000-0000-000000000000",
    listId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type PaginatedListContactsResponse
} catch (err) {
  // TODO: Handle 'err' of type Lists.GetListContactsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lists
  .getListContacts({
    accountId: "00000000-0000-0000-0000-000000000000",
    listId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PaginatedListContactsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>listId</code> | <code>string</code> | List ID |
| <code>limit?</code> | <code>number</code> | Maximum number of memberships to return<br>**Default**: 100 |
| <code>after?</code> | <code>string</code> | Cursor for the next page; cannot be combined with `before` |
| <code>before?</code> | <code>string</code> | Cursor for the previous page; cannot be combined with `after` |
| <code>subscriptionStatus?</code> | <code>[SubscriptionStatusVariantIvzoyb](src/models/subscription-status-variant-ivzoyb.ts)</code> | Per-list consent filter |
| <code>email?</code> | <code>string</code> | Exact email filter. The value is normalized before it is<br>compared, so one that is empty or all whitespace filters nothing<br>and the full collection is returned. It is compared against the<br>address as stored, so an address that was stored unnormalized<br>renders normalized in this collection and is still not matched by<br>this filter. |
| <code>includeContacts?</code> | <code>boolean</code> | Embed the whole contact in every item. Requires the `contacts:read`<br>scope in addition to `lists:read`. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lists.getListContacts(request)`

- **OnSuccess**: <code>[PaginatedListContactsResponse](src/models/paginated-list-contacts-response.ts)</code>
- **OnError**: throws <code>[Lists.GetListContactsError](src/resources/lists.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lists.getListContacts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PaginatedListContactsResponse, Lists.GetListContactsError&gt;</code>, with `result.value` of type <code>[PaginatedListContactsResponse](src/models/paginated-list-contacts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLists(request: Lists.GetListsRequest, options?: RequestOptions): ApiPromise&lt;PaginatedContactListsResponse, Lists.GetListsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the account's lists in newest-first `(created_at, id)` order.
`after` and `before` are mutually exclusive. Every list carries
`contact_count`, the number of members a campaign to it would reach.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lists.getLists({ accountId: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type PaginatedContactListsResponse
} catch (err) {
  // TODO: Handle 'err' of type Lists.GetListsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lists
  .getLists({ accountId: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PaginatedContactListsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>limit?</code> | <code>number</code> | Maximum number of lists to return<br>**Default**: 100 |
| <code>after?</code> | <code>string</code> | Cursor for the next page; cannot be combined with `before` |
| <code>before?</code> | <code>string</code> | Cursor for the previous page; cannot be combined with `after` |
| <code>name?</code> | <code>string</code> | Case-insensitive substring match on the list name. `%`, `_`, and `\`<br>match literally rather than as wildcards. The value is trimmed<br>before it is matched, so one that is empty or all whitespace filters<br>nothing and the full collection is returned. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lists.getLists(request)`

- **OnSuccess**: <code>[PaginatedContactListsResponse](src/models/paginated-contact-lists-response.ts)</code>
- **OnError**: throws <code>[Lists.GetListsError](src/resources/lists.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lists.getLists(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PaginatedContactListsResponse, Lists.GetListsError&gt;</code>, with `result.value` of type <code>[PaginatedContactListsResponse](src/models/paginated-contact-lists-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateList(request: Lists.UpdateListRequest, options?: RequestOptions): ApiPromise&lt;ContactList, Lists.UpdateListError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Partially updates one account-scoped list. An omitted or null property
leaves the stored value unchanged; a present `tags` array replaces the
stored tags, and an empty one clears them. A stored value that breaks a
bound this API introduces reads back fine and fails only when it is
re-sent here.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lists.updateList({
    accountId: "00000000-0000-0000-0000-000000000000",
    listId: "00000000-0000-0000-0000-000000000000",
    body: {},
  });
  // TODO: Handle 'response' of type ContactList
} catch (err) {
  // TODO: Handle 'err' of type Lists.UpdateListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lists
  .updateList({
    accountId: "00000000-0000-0000-0000-000000000000",
    listId: "00000000-0000-0000-0000-000000000000",
    body: {},
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>listId</code> | <code>string</code> | List ID |
| <code>body</code> | <code>[UpdateContactListRequest](src/models/update-contact-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lists.updateList(request)`

- **OnSuccess**: <code>[ContactList](src/models/contact-list.ts)</code>
- **OnError**: throws <code>[Lists.UpdateListError](src/resources/lists.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lists.updateList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactList, Lists.UpdateListError&gt;</code>, with `result.value` of type <code>[ContactList](src/models/contact-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>upsertListContact(request: Lists.UpsertListContactRequestParams, options?: RequestOptions): ApiPromise&lt;ListContact, Lists.UpsertListContactError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds one existing contact to one list, or updates the membership that
is already there, and returns the membership either way. No contact is
created.

A membership this call creates is `confirmed` unless the body names
another status. On a membership that already exists, a body naming no
status leaves the stored status exactly as it is: a PUT is not an
implicit resubscribe, and naming a status is the deliberate act that
may resubscribe. A write that names the status the membership already
holds changes nothing at all, `updated_at` included, so a retry leaves
the row identical.

`confirmed` sets `subscribed_at` and clears `unsubscribed_at`;
`unsubscribed` sets `unsubscribed_at` and leaves `subscribed_at` as it
was; `unconfirmed` sets neither.

UUID-shaped path values resolve by ID; all other values resolve by
trimmed, lowercased email. Email identifiers must be percent-encoded
exactly once as URL path segments; pass a raw email to SDKs, including
addresses such as `user+tag@example.com`.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lists.upsertListContact({
    accountId: "00000000-0000-0000-0000-000000000000",
    listId: "00000000-0000-0000-0000-000000000000",
    idOrEmail: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type ListContact
} catch (err) {
  // TODO: Handle 'err' of type Lists.UpsertListContactError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lists
  .upsertListContact({
    accountId: "00000000-0000-0000-0000-000000000000",
    listId: "00000000-0000-0000-0000-000000000000",
    idOrEmail: "some example string",
    body: {},
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListContact
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>listId</code> | <code>string</code> | List ID |
| <code>idOrEmail</code> | <code>string</code> | Contact UUID or email address. Percent-encode an email exactly once<br>as a path segment; SDK callers pass the raw email value. |
| <code>body</code> | <code>[UpsertListContactRequest](src/models/upsert-list-contact-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lists.upsertListContact(request)`

- **OnSuccess**: <code>[ListContact](src/models/list-contact.ts)</code>
- **OnError**: throws <code>[Lists.UpsertListContactError](src/resources/lists.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lists.upsertListContact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListContact, Lists.UpsertListContactError&gt;</code>, with `result.value` of type <code>[ListContact](src/models/list-contact.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Messages

> Source: [Messages](src/resources/messages.ts)

<details>
<summary><code>cancelMessage(request: Messages.CancelMessageRequest, options?: RequestOptions): ApiPromise&lt;SuccessResponse, Messages.CancelMessageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels a scheduled message. Access requires `messages:cancel:all` or a
cancel role matching the message's sender domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.messages.cancelMessage({
    accountId: "00000000-0000-0000-0000-000000000000",
    messageId: "some example string",
  });
  // TODO: Handle 'response' of type SuccessResponse
} catch (err) {
  // TODO: Handle 'err' of type Messages.CancelMessageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.messages
  .cancelMessage({ accountId: "00000000-0000-0000-0000-000000000000", messageId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SuccessResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>messageId</code> | <code>string</code> | Message API ID. Accepts the generated Message-ID returned by [Create Message](https://ahasend.com/docs/api-reference/messages/create-message) or [Create Template Message](https://ahasend.com/docs/api-reference/messages/create-template-message), for example `<uuid@example.com>`, or the bare UUID portion. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.messages.cancelMessage(request)`

- **OnSuccess**: <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: throws <code>[Messages.CancelMessageError](src/resources/messages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.messages.cancelMessage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SuccessResponse, Messages.CancelMessageError&gt;</code>, with `result.value` of type <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createConversationMessage(request: Messages.CreateConversationMessageRequestParams, options?: RequestOptions): ApiPromise&lt;CreateMessageResponse, Messages.CreateConversationMessageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates and sends a conversational message (with support for CC and BCC) to one or more recipients. This API does not support template substitutions, use Create Message instead if you need substitutions.

**Validation Requirements:**
- Either `text_content` or `html_content` is required
- `from.email` must be from a domain you own with valid DNS records
- `retention.metadata` must be between 1 and 30 days
- `retention.data` must be between 0 and 30 days
- If the `reply_to` parameter is provided, do not include `reply-to` in headers
- If the `cc` parameter is provided, do not include `cc` in headers
- `message-id` header will be ignored and automatically generated
- header names must be visible ASCII with no space and no colon; an empty name, or one holding a space, a colon or a line break, is rejected
- Schedule times must be in RFC3339 format
- `schedule.first_attempt` must be in the future and within 7 days of the request
- `schedule.expires` must be in the future and within 8 days of the request

Authorization uses the domain in `from.email`: either
`messages:send:all` or the matching domain-specific send role is
sufficient.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.messages.createConversationMessage({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: {
      from: { email: "user@example.com" },
      to: [{ email: "user@example.com" }],
      subject: "some example string",
    },
  });
  // TODO: Handle 'response' of type CreateMessageResponse
} catch (err) {
  // TODO: Handle 'err' of type Messages.CreateConversationMessageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.messages
  .createConversationMessage({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: {
      from: { email: "user@example.com" },
      to: [{ email: "user@example.com" }],
      subject: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateMessageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>idempotencyKey?</code> | <code>string</code> | Optional idempotency key for safe request retries. Must be a unique string for each logical request.<br>An identical request with a completed stored outcome returns the original status and body. An in-progress<br>execution returns 409, a changed method/path/body returns 422, and a released 5xx execution may run again.<br>Keys for non-secret responses expire after 24 hours. API-key create responses include a one-time `secret_key`,<br>so successful encrypted replay responses for those operations expire after 5 minutes. |
| <code>body</code> | <code>[CreateConversationMessageRequest](src/models/create-conversation-message-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.messages.createConversationMessage(request)`

- **OnSuccess**: <code>[CreateMessageResponse](src/models/create-message-response.ts)</code>
- **OnError**: throws <code>[Messages.CreateConversationMessageError](src/resources/messages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.messages.createConversationMessage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateMessageResponse, Messages.CreateConversationMessageError&gt;</code>, with `result.value` of type <code>[CreateMessageResponse](src/models/create-message-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createMessage(request: Messages.CreateMessageRequestParams, options?: RequestOptions): ApiPromise&lt;CreateMessageResponse, Messages.CreateMessageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates and sends a message to one or more recipients. This API cannot be used if you want to send a conversational/P2P message and set CC or BCC. Use Create Conversation Message instead.

**Validation Requirements:**
- Either `text_content` or `html_content` is required
- `from.email` must be from a domain you own with valid DNS records
- `retention.metadata` must be between 1 and 30 days
- `retention.data` must be between 0 and 30 days
- If `reply_to` is provided, do not include `reply-to` in headers
- `message-id` header will be ignored and automatically generated
- Schedule times must be in RFC3339 format
- `schedule.first_attempt` must be in the future and within 7 days of the request
- `schedule.expires` must be in the future and within 8 days of the request

**Headers and subject:**
- Header names must be visible ASCII with no space and no colon. An empty name, or one holding a space, a colon or a line break, is rejected.
- A substitution value that a header uses must not contain a line break. Such a request is rejected, and the error names the recipient.
- A `{{ name }}` in a subject that carries an emoji or an accented character is replaced before the message is built, for each recipient whose message carries substitutions. Such a subject is rejected when it holds template syntax other than `{{ name }}`, when a substitution value holds `{{`, `{%` or `{#`, or when the subject and the values combine into template syntax. See `subject`.

Authorization uses the domain in `from.email`: either
`messages:send:all` or the matching domain-specific send role is
sufficient.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.messages.createMessage({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: {
      from: { email: "user@example.com" },
      recipients: [{ email: "user@example.com" }],
      subject: "some example string",
    },
  });
  // TODO: Handle 'response' of type CreateMessageResponse
} catch (err) {
  // TODO: Handle 'err' of type Messages.CreateMessageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.messages
  .createMessage({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: {
      from: { email: "user@example.com" },
      recipients: [{ email: "user@example.com" }],
      subject: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateMessageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>idempotencyKey?</code> | <code>string</code> | Optional idempotency key for safe request retries. Must be a unique string for each logical request.<br>An identical request with a completed stored outcome returns the original status and body. An in-progress<br>execution returns 409, a changed method/path/body returns 422, and a released 5xx execution may run again.<br>Keys for non-secret responses expire after 24 hours. API-key create responses include a one-time `secret_key`,<br>so successful encrypted replay responses for those operations expire after 5 minutes. |
| <code>body</code> | <code>[CreateMessageRequest](src/models/create-message-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.messages.createMessage(request)`

- **OnSuccess**: <code>[CreateMessageResponse](src/models/create-message-response.ts)</code>
- **OnError**: throws <code>[Messages.CreateMessageError](src/resources/messages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.messages.createMessage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateMessageResponse, Messages.CreateMessageError&gt;</code>, with `result.value` of type <code>[CreateMessageResponse](src/models/create-message-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createTemplateMessage(request: Messages.CreateTemplateMessageRequestParams, options?: RequestOptions): ApiPromise&lt;CreateMessageResponse, Messages.CreateTemplateMessageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sends a stored transactional template to one or more recipients. Each recipient gets a separate message. The template supplies the body. It also supplies the subject, the sender and the reply-to when the request does not give them. To send content that is not stored in a template, use Create Message. **The message:**
The message has the template's HTML body, with the template's preview text added, and the template's text body. It has no AMP part. The message records the template: the message's `template_id` (Get Message) is the ID of this template. **Variables:**
Values for the template's variables come only from each recipient's `substitutions`. Every recipient must give a value for each required variable of the template (see `variables` on Get Template). If a recipient does not, the request is rejected with a 400 that names each recipient and the variables it does not give, and no message is sent. A value for a name that the template does not use is accepted. To fill a `list` variable, send an array; the template's `variables` show the fields each element needs. Your `subject` and `headers` resolve from the same values. A `{{ name }}` that has no value becomes empty. **Reserved variables:**
The send supplies `email` for each recipient: the recipient's address. When the template's design uses `unsubscribe_url`, the send also supplies it: a link made for each recipient. The message then carries `List-Unsubscribe` with that link and `List-Unsubscribe-Post: List-Unsubscribe=One-Click`, so the unsubscribe button of a mail client works. That button suppresses the recipient for the sending domain at once. The link opens a confirmation page, and the suppression happens when the recipient confirms. A `List-Unsubscribe` or `List-Unsubscribe-Post` in your `headers` is dropped, in any letter case. When the design does not use `unsubscribe_url`, no link is made and your headers are sent as you give them. A recipient's own value for a reserved variable is replaced. **Fields that are not accepted:**
These fields at the top of the request are rejected with a 400. Any value except `null` is rejected, `""` and `{}` included. - `substitutions`: `substitutions go on each recipient, not at the top of the request`
- `text_content`, `html_content` and `amp_content`: ` is not accepted, the template supplies the body`, with the name of the field

A request with more than one of them gets the error for the first in this list. These fields are checked as soon as the request body is read, before the rest of the request. **Sender:**
- When the request has no `from`, the message is sent from the template's default sender. When the template has no default sender, the request is rejected with a 400 `from is required because the template has no default sender`. - A `from` given in the request is used even when the template has a default sender. It must have an `email`, and it is checked as on Create Message. - The sender, the request's or the template's, must be from a domain you own with valid DNS records. - When the request has no `reply_to` and no `reply-to` in `headers`, the template's reply-to is used. **Subject:**
The request's `subject` is used when it holds more than spaces. If not, the template's published subject is used. When neither has a subject, the request is rejected with a 400 `the template has no subject, publish one on the template page or pass subject`. **Headers and subject:**
- Header names must be visible ASCII with no space and no colon. An empty name, or one holding a space, a colon or a line break, is rejected. - A substitution value that a header uses must not contain a line break. Such a request is rejected, and the error names the recipient. - A `{{ name }}` in a subject that carries an emoji or an accented character is replaced before the message is built, on every send.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.messages.createTemplateMessage({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { templateId: "00000000-0000-0000-0000-000000000000", recipients: [{ email: "user@example.com" }] },
  });
  // TODO: Handle 'response' of type CreateMessageResponse
} catch (err) {
  // TODO: Handle 'err' of type Messages.CreateTemplateMessageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.messages
  .createTemplateMessage({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { templateId: "00000000-0000-0000-0000-000000000000", recipients: [{ email: "user@example.com" }] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateMessageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>idempotencyKey?</code> | <code>string</code> | Optional idempotency key for safe request retries. Must be a unique string for each logical request.<br>An identical request with a completed stored outcome returns the original status and body. An in-progress<br>execution returns 409, a changed method/path/body returns 422, and a released 5xx execution may run again.<br>Keys for non-secret responses expire after 24 hours. API-key create responses include a one-time `secret_key`,<br>so successful encrypted replay responses for those operations expire after 5 minutes. |
| <code>body</code> | <code>[CreateTemplateMessageRequest](src/models/create-template-message-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.messages.createTemplateMessage(request)`

- **OnSuccess**: <code>[CreateMessageResponse](src/models/create-message-response.ts)</code>
- **OnError**: throws <code>[Messages.CreateTemplateMessageError](src/resources/messages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.messages.createTemplateMessage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateMessageResponse, Messages.CreateTemplateMessageError&gt;</code>, with `result.value` of type <code>[CreateMessageResponse](src/models/create-message-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMessage(request: Messages.GetMessageRequest, options?: RequestOptions): ApiPromise&lt;Message, Messages.GetMessageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the complete message by its ID, including raw content and parsed content structure.
Access requires `messages:read:all` or a read role matching the
message's sender domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.messages.getMessage({
    accountId: "00000000-0000-0000-0000-000000000000",
    messageId: "some example string",
  });
  // TODO: Handle 'response' of type Message
} catch (err) {
  // TODO: Handle 'err' of type Messages.GetMessageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.messages
  .getMessage({ accountId: "00000000-0000-0000-0000-000000000000", messageId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Message
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>messageId</code> | <code>string</code> | Message API ID. Accepts the generated Message-ID returned by [Create Message](https://ahasend.com/docs/api-reference/messages/create-message) or [Create Template Message](https://ahasend.com/docs/api-reference/messages/create-template-message), for example `<uuid@example.com>`, or the bare UUID portion. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.messages.getMessage(request)`

- **OnSuccess**: <code>[Message](src/models/message.ts)</code>
- **OnError**: throws <code>[Messages.GetMessageError](src/resources/messages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.messages.getMessage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Message, Messages.GetMessageError&gt;</code>, with `result.value` of type <code>[Message](src/models/message.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMessages(request: Messages.GetMessagesRequest, options?: RequestOptions): ApiPromise&lt;PaginatedMessagesResponse, Messages.GetMessagesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of message summaries for the account. Can be filtered by various parameters.

`messages:read:all` can read across the account. Domain-scoped keys see
only messages for domains authorized by their matching read roles.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.messages.getMessages({
    accountId: "00000000-0000-0000-0000-000000000000",
    status: "Bounced,Failed",
    tags: "billing,urgent",
    fromTime: new Date(Date.UTC(2023, 11, 25, 10, 30, 0)),
    toTime: new Date(Date.UTC(2023, 11, 26, 10, 30, 0)),
  });
  // TODO: Handle 'response' of type PaginatedMessagesResponse
} catch (err) {
  // TODO: Handle 'err' of type Messages.GetMessagesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.messages
  .getMessages({
    accountId: "00000000-0000-0000-0000-000000000000",
    status: "Bounced,Failed",
    tags: "billing,urgent",
    fromTime: new Date(Date.UTC(2023, 11, 25, 10, 30, 0)),
    toTime: new Date(Date.UTC(2023, 11, 26, 10, 30, 0)),
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PaginatedMessagesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>status?</code> | <code>string</code> | Filter by comma-separated list of message statuses. Allowed values are:<br>`Received`, `Delivered`, `Opened`, `Clicked`, `Deferred`, `Bounced`, `Failed`, `Suppressed`,<br>`Sandbox Delivered`, `Sandbox Deferred`, `Sandbox Failed`, `Sandbox Bounced`,<br>and `Sandbox Suppressed`.<br><br>Delivery and engagement statuses are cumulative: `Delivered` also matches messages<br>currently marked `Opened` or `Clicked`, and `Opened` also matches messages currently<br>marked `Clicked`. |
| <code>sender?</code> | <code>string</code> | Sender email address (must be from domain in API key scopes) |
| <code>recipient?</code> | <code>string</code> | Recipient email address |
| <code>subject?</code> | <code>string</code> | Filter by subject text |
| <code>messageIdHeader?</code> | <code>string</code> | Filter by message ID header (same ID returned by CreateMessage API) |
| <code>tags?</code> | <code>string</code> | Filter by comma-separated list of tags (max 20) |
| <code>fromTime?</code> | <code>Date</code> (date-time) | Filter messages created after this time (RFC3339 format) |
| <code>toTime?</code> | <code>Date</code> (date-time) | Filter messages created before this time (RFC3339 format) |
| <code>limit?</code> | <code>number</code> | Maximum number of items to return (1-100)<br>**Default**: 100 |
| <code>after?</code> | <code>string</code> | Pagination cursor for the next page. Provide the value provided in `next_cursor` from the response. |
| <code>before?</code> | <code>string</code> | Pagination cursor for the previous page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.messages.getMessages(request)`

- **OnSuccess**: <code>[PaginatedMessagesResponse](src/models/paginated-messages-response.ts)</code>
- **OnError**: throws <code>[Messages.GetMessagesError](src/resources/messages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.messages.getMessages(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PaginatedMessagesResponse, Messages.GetMessagesError&gt;</code>, with `result.value` of type <code>[PaginatedMessagesResponse](src/models/paginated-messages-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Routes

> Source: [Routes](src/resources/routes.ts)

<details>
<summary><code>createRoute(request: Routes.CreateRouteRequestParams, options?: RequestOptions): ApiPromise&lt;CreatedRoute, Routes.CreateRouteError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new route for inbound email routing. Authorization uses the
domain in `recipient`: the global write role or its matching
domain-specific write role is sufficient.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routes.createRoute({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { name: "some example string", url: "https://example.com", recipient: "some example string" },
  });
  // TODO: Handle 'response' of type CreatedRoute
} catch (err) {
  // TODO: Handle 'err' of type Routes.CreateRouteError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routes
  .createRoute({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { name: "some example string", url: "https://example.com", recipient: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreatedRoute
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>idempotencyKey?</code> | <code>string</code> | Optional idempotency key for safe request retries. Must be a unique string for each logical request.<br>An identical request with a completed stored outcome returns the original status and body. An in-progress<br>execution returns 409, a changed method/path/body returns 422, and a released 5xx execution may run again.<br>Keys for non-secret responses expire after 24 hours. API-key create responses include a one-time `secret_key`,<br>so successful encrypted replay responses for those operations expire after 5 minutes. |
| <code>body</code> | <code>[CreateRouteRequest](src/models/create-route-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routes.createRoute(request)`

- **OnSuccess**: <code>[CreatedRoute](src/models/created-route.ts)</code>
- **OnError**: throws <code>[Routes.CreateRouteError](src/resources/routes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routes.createRoute(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreatedRoute, Routes.CreateRouteError&gt;</code>, with `result.value` of type <code>[CreatedRoute](src/models/created-route.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRoute(request: Routes.DeleteRouteRequest, options?: RequestOptions): ApiPromise&lt;SuccessResponse, Routes.DeleteRouteError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a route. Access requires the global delete role or a delete role
matching the route's recipient domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routes.deleteRoute({
    accountId: "00000000-0000-0000-0000-000000000000",
    routeId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type SuccessResponse
} catch (err) {
  // TODO: Handle 'err' of type Routes.DeleteRouteError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routes
  .deleteRoute({
    accountId: "00000000-0000-0000-0000-000000000000",
    routeId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SuccessResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>routeId</code> | <code>string</code> | Route ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routes.deleteRoute(request)`

- **OnSuccess**: <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: throws <code>[Routes.DeleteRouteError](src/resources/routes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routes.deleteRoute(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SuccessResponse, Routes.DeleteRouteError&gt;</code>, with `result.value` of type <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRoute(request: Routes.GetRouteRequest, options?: RequestOptions): ApiPromise&lt;Route, Routes.GetRouteError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a specific route by ID. Access requires the global read role or
a read role matching the route's recipient domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routes.getRoute({
    accountId: "00000000-0000-0000-0000-000000000000",
    routeId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type Route
} catch (err) {
  // TODO: Handle 'err' of type Routes.GetRouteError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routes
  .getRoute({
    accountId: "00000000-0000-0000-0000-000000000000",
    routeId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Route
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>routeId</code> | <code>string</code> | Route ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routes.getRoute(request)`

- **OnSuccess**: <code>[Route](src/models/route.ts)</code>
- **OnError**: throws <code>[Routes.GetRouteError](src/resources/routes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routes.getRoute(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Route, Routes.GetRouteError&gt;</code>, with `result.value` of type <code>[Route](src/models/route.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRoutes(request: Routes.GetRoutesRequest, options?: RequestOptions): ApiPromise&lt;PaginatedRoutesResponse, Routes.GetRoutesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of routes for the account. A domain-scoped key must
provide the matching `domain` query parameter; the global read role can
list without that filter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routes.getRoutes({ accountId: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type PaginatedRoutesResponse
} catch (err) {
  // TODO: Handle 'err' of type Routes.GetRoutesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routes
  .getRoutes({ accountId: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PaginatedRoutesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>domain?</code> | <code>string</code> | Domain to filter routes by. Required when using a domain-scoped routes:read:{domain} API key. |
| <code>limit?</code> | <code>number</code> | Maximum number of items to return (1-100)<br>**Default**: 100 |
| <code>after?</code> | <code>string</code> | Pagination cursor for the next page. Provide the value provided in `next_cursor` from the response. |
| <code>before?</code> | <code>string</code> | Pagination cursor for the previous page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routes.getRoutes(request)`

- **OnSuccess**: <code>[PaginatedRoutesResponse](src/models/paginated-routes-response.ts)</code>
- **OnError**: throws <code>[Routes.GetRoutesError](src/resources/routes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routes.getRoutes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PaginatedRoutesResponse, Routes.GetRoutesError&gt;</code>, with `result.value` of type <code>[PaginatedRoutesResponse](src/models/paginated-routes-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRoute(request: Routes.UpdateRouteRequestParams, options?: RequestOptions): ApiPromise&lt;Route, Routes.UpdateRouteError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing route. A domain-scoped key must authorize the
existing recipient domain and, when `recipient` changes, the new domain;
`routes:write:all` satisfies both checks.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routes.updateRoute({
    accountId: "00000000-0000-0000-0000-000000000000",
    routeId: "00000000-0000-0000-0000-000000000000",
    body: {},
  });
  // TODO: Handle 'response' of type Route
} catch (err) {
  // TODO: Handle 'err' of type Routes.UpdateRouteError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routes
  .updateRoute({
    accountId: "00000000-0000-0000-0000-000000000000",
    routeId: "00000000-0000-0000-0000-000000000000",
    body: {},
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Route
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>routeId</code> | <code>string</code> | Route ID |
| <code>body</code> | <code>[UpdateRouteRequest](src/models/update-route-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routes.updateRoute(request)`

- **OnSuccess**: <code>[Route](src/models/route.ts)</code>
- **OnError**: throws <code>[Routes.UpdateRouteError](src/resources/routes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routes.updateRoute(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Route, Routes.UpdateRouteError&gt;</code>, with `result.value` of type <code>[Route](src/models/route.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SmtpCredentials

> Source: [SmtpCredentials](src/resources/smtp-credentials.ts)

<details>
<summary><code>createSmtpCredential(request: SmtpCredentials.CreateSmtpCredentialRequestParams, options?: RequestOptions): ApiPromise&lt;CreatedSmtpCredential, SmtpCredentials.CreateSmtpCredentialError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new SMTP credential for SMTP authentication. A `scoped`
credential requires at least one domain and the key must have write
permission for every supplied domain. A `global` credential requires
`smtp-credentials:write:all`; supplied domains are accepted but ignored,
and the response contains `domains: []`. SMTP credentials have no
update endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.smtpCredentials.createSmtpCredential({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { name: "some example string", scope: Scope.Global },
  });
  // TODO: Handle 'response' of type CreatedSmtpCredential
} catch (err) {
  // TODO: Handle 'err' of type SmtpCredentials.CreateSmtpCredentialError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.smtpCredentials
  .createSmtpCredential({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { name: "some example string", scope: Scope.Global },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreatedSmtpCredential
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>idempotencyKey?</code> | <code>string</code> | Optional idempotency key for safe request retries. Must be a unique string for each logical request.<br>An identical request with a completed stored outcome returns the original status and body. An in-progress<br>execution returns 409, a changed method/path/body returns 422, and a released 5xx execution may run again.<br>Keys for non-secret responses expire after 24 hours. API-key create responses include a one-time `secret_key`,<br>so successful encrypted replay responses for those operations expire after 5 minutes. |
| <code>body</code> | <code>[CreateSmtpCredentialRequest](src/models/create-smtp-credential-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.smtpCredentials.createSmtpCredential(request)`

- **OnSuccess**: <code>[CreatedSmtpCredential](src/models/created-smtp-credential.ts)</code>
- **OnError**: throws <code>[SmtpCredentials.CreateSmtpCredentialError](src/resources/smtp-credentials.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.smtpCredentials.createSmtpCredential(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreatedSmtpCredential, SmtpCredentials.CreateSmtpCredentialError&gt;</code>, with `result.value` of type <code>[CreatedSmtpCredential](src/models/created-smtp-credential.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSmtpCredential(request: SmtpCredentials.DeleteSmtpCredentialRequest, options?: RequestOptions): ApiPromise&lt;SuccessResponse, SmtpCredentials.DeleteSmtpCredentialError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an SMTP credential. Access requires the global delete role or a
delete role matching at least one associated domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.smtpCredentials.deleteSmtpCredential({
    accountId: "00000000-0000-0000-0000-000000000000",
    smtpCredentialId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type SuccessResponse
} catch (err) {
  // TODO: Handle 'err' of type SmtpCredentials.DeleteSmtpCredentialError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.smtpCredentials
  .deleteSmtpCredential({
    accountId: "00000000-0000-0000-0000-000000000000",
    smtpCredentialId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SuccessResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>smtpCredentialId</code> | <code>string</code> | SMTP Credential ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.smtpCredentials.deleteSmtpCredential(request)`

- **OnSuccess**: <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: throws <code>[SmtpCredentials.DeleteSmtpCredentialError](src/resources/smtp-credentials.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.smtpCredentials.deleteSmtpCredential(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SuccessResponse, SmtpCredentials.DeleteSmtpCredentialError&gt;</code>, with `result.value` of type <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSmtpCredential(request: SmtpCredentials.GetSmtpCredentialRequest, options?: RequestOptions): ApiPromise&lt;SmtpCredential, SmtpCredentials.GetSmtpCredentialError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a specific SMTP credential by ID. Access requires the global
read role or a read role matching at least one associated domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.smtpCredentials.getSmtpCredential({
    accountId: "00000000-0000-0000-0000-000000000000",
    smtpCredentialId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type SmtpCredential
} catch (err) {
  // TODO: Handle 'err' of type SmtpCredentials.GetSmtpCredentialError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.smtpCredentials
  .getSmtpCredential({
    accountId: "00000000-0000-0000-0000-000000000000",
    smtpCredentialId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SmtpCredential
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>smtpCredentialId</code> | <code>string</code> | SMTP Credential ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.smtpCredentials.getSmtpCredential(request)`

- **OnSuccess**: <code>[SmtpCredential](src/models/smtp-credential.ts)</code>
- **OnError**: throws <code>[SmtpCredentials.GetSmtpCredentialError](src/resources/smtp-credentials.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.smtpCredentials.getSmtpCredential(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SmtpCredential, SmtpCredentials.GetSmtpCredentialError&gt;</code>, with `result.value` of type <code>[SmtpCredential](src/models/smtp-credential.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSmtpCredentials(request: SmtpCredentials.GetSmtpCredentialsRequest, options?: RequestOptions): ApiPromise&lt;PaginatedSmtpCredentialsResponse, SmtpCredentials.GetSmtpCredentialsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of SMTP credentials for the account. The global read role
sees all credentials; domain-scoped roles return credentials associated
with at least one authorized domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.smtpCredentials.getSmtpCredentials({
    accountId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type PaginatedSmtpCredentialsResponse
} catch (err) {
  // TODO: Handle 'err' of type SmtpCredentials.GetSmtpCredentialsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.smtpCredentials
  .getSmtpCredentials({ accountId: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PaginatedSmtpCredentialsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>limit?</code> | <code>number</code> | Maximum number of items to return (1-100)<br>**Default**: 100 |
| <code>after?</code> | <code>string</code> | Pagination cursor for the next page. Provide the value provided in `next_cursor` from the response. |
| <code>before?</code> | <code>string</code> | Pagination cursor for the previous page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.smtpCredentials.getSmtpCredentials(request)`

- **OnSuccess**: <code>[PaginatedSmtpCredentialsResponse](src/models/paginated-smtp-credentials-response.ts)</code>
- **OnError**: throws <code>[SmtpCredentials.GetSmtpCredentialsError](src/resources/smtp-credentials.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.smtpCredentials.getSmtpCredentials(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PaginatedSmtpCredentialsResponse, SmtpCredentials.GetSmtpCredentialsError&gt;</code>, with `result.value` of type <code>[PaginatedSmtpCredentialsResponse](src/models/paginated-smtp-credentials-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Statistics

> Source: [Statistics](src/resources/statistics.ts)

<details>
<summary><code>getBounceStatistics(request: Statistics.GetBounceStatisticsRequest, options?: RequestOptions): ApiPromise&lt;BounceStatisticsResponse, Statistics.GetBounceStatisticsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns transactional bounce statistics grouped by classification

The global statistics role can query all sender domains. A
domain-scoped key is limited to authorized domains and must authorize
every comma-separated value supplied in `sender_domain`.

**Query Parameters:**
- `from_time`: Filter statistics after this date (RFC3339 format)
- `to_time`: Filter statistics before this date (RFC3339 format)
- `sender_domain`: Filter by sender domain
- `recipient_domains`: Filter by recipient domain
- `tags`: Filter by tags (comma-separated)
- `group_by`: Group by time period (hour, day, week, month)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.statistics.getBounceStatistics({
    accountId: "00000000-0000-0000-0000-000000000000",
    recipientDomains: "gmail.com,googlemail.com",
  });
  // TODO: Handle 'response' of type BounceStatisticsResponse
} catch (err) {
  // TODO: Handle 'err' of type Statistics.GetBounceStatisticsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.statistics
  .getBounceStatistics({
    accountId: "00000000-0000-0000-0000-000000000000",
    recipientDomains: "gmail.com,googlemail.com",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BounceStatisticsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>fromTime?</code> | <code>Date</code> (date-time) | Filter statistics after this datetime (RFC3339 format) |
| <code>toTime?</code> | <code>Date</code> (date-time) | Filter statistics before this datetime (RFC3339 format) |
| <code>senderDomain?</code> | <code>string</code> | Comma-separated sender domains; the key must authorize every requested domain |
| <code>recipientDomains?</code> | <code>string</code> | Filter by a comma separated list of recipient domains |
| <code>tags?</code> | <code>string</code> | Filter by tags (comma-separated) |
| <code>groupBy?</code> | <code>[GroupBy](src/models/group-by.ts)</code> | Group by time period<br>**Default**: "day" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.statistics.getBounceStatistics(request)`

- **OnSuccess**: <code>[BounceStatisticsResponse](src/models/bounce-statistics-response.ts)</code>
- **OnError**: throws <code>[Statistics.GetBounceStatisticsError](src/resources/statistics.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.statistics.getBounceStatistics(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BounceStatisticsResponse, Statistics.GetBounceStatisticsError&gt;</code>, with `result.value` of type <code>[BounceStatisticsResponse](src/models/bounce-statistics-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDeliverabilityStatistics(request: Statistics.GetDeliverabilityStatisticsRequest, options?: RequestOptions): ApiPromise&lt;DeliverabilityStatisticsResponse, Statistics.GetDeliverabilityStatisticsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns transactional deliverability statistics grouped by status

The global statistics role can query all sender domains. A
domain-scoped key is limited to authorized domains and must authorize
every comma-separated value supplied in `sender_domain`.

**Query Parameters:**
- `from_time`: Filter statistics after this date (RFC3339 format)
- `to_time`: Filter statistics before this date (RFC3339 format)
- `sender_domain`: Filter by sender domain
- `recipient_domains`: Filter by recipient domain
- `tags`: Filter by tags (comma-separated)
- `group_by`: Group by time period (hour, day, week, month)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.statistics.getDeliverabilityStatistics({
    accountId: "00000000-0000-0000-0000-000000000000",
    recipientDomains: "gmail.com,googlemail.com",
  });
  // TODO: Handle 'response' of type DeliverabilityStatisticsResponse
} catch (err) {
  // TODO: Handle 'err' of type Statistics.GetDeliverabilityStatisticsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.statistics
  .getDeliverabilityStatistics({
    accountId: "00000000-0000-0000-0000-000000000000",
    recipientDomains: "gmail.com,googlemail.com",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeliverabilityStatisticsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>fromTime?</code> | <code>Date</code> (date-time) | Filter statistics after this datetime (RFC3339 format) |
| <code>toTime?</code> | <code>Date</code> (date-time) | Filter statistics before this datetime (RFC3339 format) |
| <code>senderDomain?</code> | <code>string</code> | Comma-separated sender domains; the key must authorize every requested domain |
| <code>recipientDomains?</code> | <code>string</code> | Filter by a comma separated list of recipient domains |
| <code>tags?</code> | <code>string</code> | Filter by tags (comma-separated) |
| <code>groupBy?</code> | <code>[GroupBy](src/models/group-by.ts)</code> | Group by time period<br>**Default**: "day" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.statistics.getDeliverabilityStatistics(request)`

- **OnSuccess**: <code>[DeliverabilityStatisticsResponse](src/models/deliverability-statistics-response.ts)</code>
- **OnError**: throws <code>[Statistics.GetDeliverabilityStatisticsError](src/resources/statistics.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.statistics.getDeliverabilityStatistics(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeliverabilityStatisticsResponse, Statistics.GetDeliverabilityStatisticsError&gt;</code>, with `result.value` of type <code>[DeliverabilityStatisticsResponse](src/models/deliverability-statistics-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDeliveryTimeStatistics(request: Statistics.GetDeliveryTimeStatisticsRequest, options?: RequestOptions): ApiPromise&lt;DeliveryTimeStatisticsResponse, Statistics.GetDeliveryTimeStatisticsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns transactional delivery time statistics grouped by recipient domain

The global statistics role can query all sender domains. A
domain-scoped key is limited to authorized domains and must authorize
every comma-separated value supplied in `sender_domain`.

**Query Parameters:**
- `from_time`: Filter statistics after this date (RFC3339 format)
- `to_time`: Filter statistics before this date (RFC3339 format)
- `sender_domain`: Filter by sender domain
- `recipient_domains`: Filter by recipient domains
- `tags`: Filter by tags (comma-separated)
- `group_by`: Group by time period (hour, day, week, month)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.statistics.getDeliveryTimeStatistics({
    accountId: "00000000-0000-0000-0000-000000000000",
    recipientDomains: "gmail.com,googlemail.com",
  });
  // TODO: Handle 'response' of type DeliveryTimeStatisticsResponse
} catch (err) {
  // TODO: Handle 'err' of type Statistics.GetDeliveryTimeStatisticsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.statistics
  .getDeliveryTimeStatistics({
    accountId: "00000000-0000-0000-0000-000000000000",
    recipientDomains: "gmail.com,googlemail.com",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeliveryTimeStatisticsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>fromTime?</code> | <code>Date</code> (date-time) | Filter statistics after this datetime (RFC3339 format) |
| <code>toTime?</code> | <code>Date</code> (date-time) | Filter statistics before this datetime (RFC3339 format) |
| <code>senderDomain?</code> | <code>string</code> | Comma-separated sender domains; the key must authorize every requested domain |
| <code>recipientDomains?</code> | <code>string</code> | Filter by a comma separated list of recipient domains |
| <code>tags?</code> | <code>string</code> | Filter by tags (comma-separated) |
| <code>groupBy?</code> | <code>[GroupBy](src/models/group-by.ts)</code> | Group by time period<br>**Default**: "day" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.statistics.getDeliveryTimeStatistics(request)`

- **OnSuccess**: <code>[DeliveryTimeStatisticsResponse](src/models/delivery-time-statistics-response.ts)</code>
- **OnError**: throws <code>[Statistics.GetDeliveryTimeStatisticsError](src/resources/statistics.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.statistics.getDeliveryTimeStatistics(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeliveryTimeStatisticsResponse, Statistics.GetDeliveryTimeStatisticsError&gt;</code>, with `result.value` of type <code>[DeliveryTimeStatisticsResponse](src/models/delivery-time-statistics-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Subaccounts

> Source: [Subaccounts](src/resources/subaccounts.ts)

<details>
<summary><code>createSubAccount(request: Subaccounts.CreateSubAccountRequestParams, options?: RequestOptions): ApiPromise&lt;SubAccount, Subaccounts.CreateSubAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new sub account under the parent account

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subaccounts.createSubAccount({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { name: "some example string", website: "some example string" },
  });
  // TODO: Handle 'response' of type SubAccount
} catch (err) {
  // TODO: Handle 'err' of type Subaccounts.CreateSubAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subaccounts
  .createSubAccount({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { name: "some example string", website: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SubAccount
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Parent account ID |
| <code>idempotencyKey?</code> | <code>string</code> | Optional idempotency key for safe request retries. Must be a unique string for each logical request.<br>An identical request with a completed stored outcome returns the original status and body. An in-progress<br>execution returns 409, a changed method/path/body returns 422, and a released 5xx execution may run again.<br>Keys for non-secret responses expire after 24 hours. API-key create responses include a one-time `secret_key`,<br>so successful encrypted replay responses for those operations expire after 5 minutes. |
| <code>body</code> | <code>[CreateSubAccountRequest](src/models/create-sub-account-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subaccounts.createSubAccount(request)`

- **OnSuccess**: <code>[SubAccount](src/models/sub-account.ts)</code>
- **OnError**: throws <code>[Subaccounts.CreateSubAccountError](src/resources/subaccounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subaccounts.createSubAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SubAccount, Subaccounts.CreateSubAccountError&gt;</code>, with `result.value` of type <code>[SubAccount](src/models/sub-account.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createSubAccountApiKey(request: Subaccounts.CreateSubAccountApiKeyRequest, options?: RequestOptions): ApiPromise&lt;V2AccountsSubAccountsApiKeysResponse, Subaccounts.CreateSubAccountApiKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an API key owned by the sub account. Parent credentials must belong to the parent account and include `sub-account-api-keys:write`; sub-account credentials cannot manage nested API keys. The returned `secret_key` authenticates as the child account and should be stored immediately.

Bootstrap example:
1. Create the sub account with `POST /v2/accounts/{account_id}/sub-accounts` and a unique `Idempotency-Key`.
2. Create the bootstrap child API key with this endpoint and a different unique `Idempotency-Key`.
3. Store the one-time `secret_key` from the `201` response. Exact idempotent replays within 5 minutes return the same `secret_key`.
4. Use that child secret with the child `sub_account_id` as the `account_id` on ordinary v2 routes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subaccounts.createSubAccountApiKey({
    accountId: "00000000-0000-0000-0000-000000000000",
    subAccountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { label: "Bootstrap key", scopes: ["messages:send:all", "domains:read"] },
  });
  // TODO: Handle 'response' of type V2AccountsSubAccountsApiKeysResponse
} catch (err) {
  // TODO: Handle 'err' of type Subaccounts.CreateSubAccountApiKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subaccounts
  .createSubAccountApiKey({
    accountId: "00000000-0000-0000-0000-000000000000",
    subAccountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { label: "Bootstrap key", scopes: ["messages:send:all", "domains:read"] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V2AccountsSubAccountsApiKeysResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Parent account ID |
| <code>subAccountId</code> | <code>string</code> | Sub account ID |
| <code>idempotencyKey?</code> | <code>string</code> | Optional idempotency key for safe request retries. Must be a unique string for each logical request.<br>An identical request with a completed stored outcome returns the original status and body. An in-progress<br>execution returns 409, a changed method/path/body returns 422, and a released 5xx execution may run again.<br>Keys for non-secret responses expire after 24 hours. API-key create responses include a one-time `secret_key`,<br>so successful encrypted replay responses for those operations expire after 5 minutes. |
| <code>body</code> | <code>[CreateApiKeyRequest](src/models/create-api-key-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subaccounts.createSubAccountApiKey(request)`

- **OnSuccess**: <code>[V2AccountsSubAccountsApiKeysResponse](src/models/v2-accounts-sub-accounts-api-keys-response.ts)</code>
- **OnError**: throws <code>[Subaccounts.CreateSubAccountApiKeyError](src/resources/subaccounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subaccounts.createSubAccountApiKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V2AccountsSubAccountsApiKeysResponse, Subaccounts.CreateSubAccountApiKeyError&gt;</code>, with `result.value` of type <code>[V2AccountsSubAccountsApiKeysResponse](src/models/v2-accounts-sub-accounts-api-keys-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSubAccount(request: Subaccounts.DeleteSubAccountRequest, options?: RequestOptions): ApiPromise&lt;SuccessResponse, Subaccounts.DeleteSubAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Soft-deletes a sub account under the parent account

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subaccounts.deleteSubAccount({
    accountId: "00000000-0000-0000-0000-000000000000",
    subAccountId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type SuccessResponse
} catch (err) {
  // TODO: Handle 'err' of type Subaccounts.DeleteSubAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subaccounts
  .deleteSubAccount({
    accountId: "00000000-0000-0000-0000-000000000000",
    subAccountId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SuccessResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Parent account ID |
| <code>subAccountId</code> | <code>string</code> | Sub account ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subaccounts.deleteSubAccount(request)`

- **OnSuccess**: <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: throws <code>[Subaccounts.DeleteSubAccountError](src/resources/subaccounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subaccounts.deleteSubAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SuccessResponse, Subaccounts.DeleteSubAccountError&gt;</code>, with `result.value` of type <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSubAccountApiKey(request: Subaccounts.DeleteSubAccountApiKeyRequest, options?: RequestOptions): ApiPromise&lt;SuccessResponse, Subaccounts.DeleteSubAccountApiKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an API key owned by a sub account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subaccounts.deleteSubAccountApiKey({
    accountId: "00000000-0000-0000-0000-000000000000",
    subAccountId: "00000000-0000-0000-0000-000000000000",
    keyId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type SuccessResponse
} catch (err) {
  // TODO: Handle 'err' of type Subaccounts.DeleteSubAccountApiKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subaccounts
  .deleteSubAccountApiKey({
    accountId: "00000000-0000-0000-0000-000000000000",
    subAccountId: "00000000-0000-0000-0000-000000000000",
    keyId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SuccessResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Parent account ID |
| <code>subAccountId</code> | <code>string</code> | Sub account ID |
| <code>keyId</code> | <code>string</code> | API key ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subaccounts.deleteSubAccountApiKey(request)`

- **OnSuccess**: <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: throws <code>[Subaccounts.DeleteSubAccountApiKeyError](src/resources/subaccounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subaccounts.deleteSubAccountApiKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SuccessResponse, Subaccounts.DeleteSubAccountApiKeyError&gt;</code>, with `result.value` of type <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSubAccount(request: Subaccounts.GetSubAccountRequest, options?: RequestOptions): ApiPromise&lt;SubAccount, Subaccounts.GetSubAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a specific sub account under the parent account

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subaccounts.getSubAccount({
    accountId: "00000000-0000-0000-0000-000000000000",
    subAccountId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type SubAccount
} catch (err) {
  // TODO: Handle 'err' of type Subaccounts.GetSubAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subaccounts
  .getSubAccount({
    accountId: "00000000-0000-0000-0000-000000000000",
    subAccountId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SubAccount
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Parent account ID |
| <code>subAccountId</code> | <code>string</code> | Sub account ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subaccounts.getSubAccount(request)`

- **OnSuccess**: <code>[SubAccount](src/models/sub-account.ts)</code>
- **OnError**: throws <code>[Subaccounts.GetSubAccountError](src/resources/subaccounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subaccounts.getSubAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SubAccount, Subaccounts.GetSubAccountError&gt;</code>, with `result.value` of type <code>[SubAccount](src/models/sub-account.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSubAccountApiKey(request: Subaccounts.GetSubAccountApiKeyRequest, options?: RequestOptions): ApiPromise&lt;ApiKey, Subaccounts.GetSubAccountApiKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a specific API key owned by a sub account. The `secret_key` field is omitted from read responses.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subaccounts.getSubAccountApiKey({
    accountId: "00000000-0000-0000-0000-000000000000",
    subAccountId: "00000000-0000-0000-0000-000000000000",
    keyId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type ApiKey
} catch (err) {
  // TODO: Handle 'err' of type Subaccounts.GetSubAccountApiKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subaccounts
  .getSubAccountApiKey({
    accountId: "00000000-0000-0000-0000-000000000000",
    subAccountId: "00000000-0000-0000-0000-000000000000",
    keyId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiKey
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Parent account ID |
| <code>subAccountId</code> | <code>string</code> | Sub account ID |
| <code>keyId</code> | <code>string</code> | API key ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subaccounts.getSubAccountApiKey(request)`

- **OnSuccess**: <code>[ApiKey](src/models/api-key.ts)</code>
- **OnError**: throws <code>[Subaccounts.GetSubAccountApiKeyError](src/resources/subaccounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subaccounts.getSubAccountApiKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiKey, Subaccounts.GetSubAccountApiKeyError&gt;</code>, with `result.value` of type <code>[ApiKey](src/models/api-key.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSubAccountsUsage(request: Subaccounts.GetSubAccountsUsageRequest, options?: RequestOptions): ApiPromise&lt;SubAccountUsageResponse, Subaccounts.GetSubAccountsUsageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns current billing-period usage and proportional allocated cost for the parent and active sub accounts

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subaccounts.getSubAccountsUsage({
    accountId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type SubAccountUsageResponse
} catch (err) {
  // TODO: Handle 'err' of type Subaccounts.GetSubAccountsUsageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subaccounts
  .getSubAccountsUsage({ accountId: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SubAccountUsageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Parent account ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subaccounts.getSubAccountsUsage(request)`

- **OnSuccess**: <code>[SubAccountUsageResponse](src/models/sub-account-usage-response.ts)</code>
- **OnError**: throws <code>[Subaccounts.GetSubAccountsUsageError](src/resources/subaccounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subaccounts.getSubAccountsUsage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SubAccountUsageResponse, Subaccounts.GetSubAccountsUsageError&gt;</code>, with `result.value` of type <code>[SubAccountUsageResponse](src/models/sub-account-usage-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSubAccountApiKeys(request: Subaccounts.ListSubAccountApiKeysRequest, options?: RequestOptions): ApiPromise&lt;PaginatedApiKeysResponse, Subaccounts.ListSubAccountApiKeysError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a cursor-paginated list of API keys owned by a sub account. The `secret_key` field is omitted from list responses.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subaccounts.listSubAccountApiKeys({
    accountId: "00000000-0000-0000-0000-000000000000",
    subAccountId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type PaginatedApiKeysResponse
} catch (err) {
  // TODO: Handle 'err' of type Subaccounts.ListSubAccountApiKeysError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subaccounts
  .listSubAccountApiKeys({
    accountId: "00000000-0000-0000-0000-000000000000",
    subAccountId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PaginatedApiKeysResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Parent account ID |
| <code>subAccountId</code> | <code>string</code> | Sub account ID |
| <code>limit?</code> | <code>number</code> | Maximum number of items to return (1-100)<br>**Default**: 100 |
| <code>after?</code> | <code>string</code> | Pagination cursor for the next page. Provide the value from `next_cursor` in the response. |
| <code>before?</code> | <code>string</code> | Pagination cursor for the previous page. Provide the value from `previous_cursor` in the response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subaccounts.listSubAccountApiKeys(request)`

- **OnSuccess**: <code>[PaginatedApiKeysResponse](src/models/paginated-api-keys-response.ts)</code>
- **OnError**: throws <code>[Subaccounts.ListSubAccountApiKeysError](src/resources/subaccounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subaccounts.listSubAccountApiKeys(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PaginatedApiKeysResponse, Subaccounts.ListSubAccountApiKeysError&gt;</code>, with `result.value` of type <code>[PaginatedApiKeysResponse](src/models/paginated-api-keys-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSubAccounts(request: Subaccounts.ListSubAccountsRequest, options?: RequestOptions): ApiPromise&lt;PaginatedSubAccountsResponse, Subaccounts.ListSubAccountsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a cursor-paginated list of sub accounts under the parent account. Soft-deleted sub accounts are not included; usage billed for sub accounts deleted during the current period is reported by the usage endpoint's `removed_sub_accounts` aggregate.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subaccounts.listSubAccounts({
    accountId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type PaginatedSubAccountsResponse
} catch (err) {
  // TODO: Handle 'err' of type Subaccounts.ListSubAccountsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subaccounts
  .listSubAccounts({ accountId: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PaginatedSubAccountsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Parent account ID |
| <code>limit?</code> | <code>number</code> | Maximum number of items to return (1-100)<br>**Default**: 100 |
| <code>after?</code> | <code>string</code> | Pagination cursor for the next page. Provide the value from `next_cursor` in the response. |
| <code>before?</code> | <code>string</code> | Pagination cursor for the previous page. Provide the value from `previous_cursor` in the response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subaccounts.listSubAccounts(request)`

- **OnSuccess**: <code>[PaginatedSubAccountsResponse](src/models/paginated-sub-accounts-response.ts)</code>
- **OnError**: throws <code>[Subaccounts.ListSubAccountsError](src/resources/subaccounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subaccounts.listSubAccounts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PaginatedSubAccountsResponse, Subaccounts.ListSubAccountsError&gt;</code>, with `result.value` of type <code>[PaginatedSubAccountsResponse](src/models/paginated-sub-accounts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>suspendSubAccount(request: Subaccounts.SuspendSubAccountRequestParams, options?: RequestOptions): ApiPromise&lt;SubAccount, Subaccounts.SuspendSubAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Pauses sending on a sub account under the parent account. The status of the sub account becomes `suspended`.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subaccounts.suspendSubAccount({
    accountId: "00000000-0000-0000-0000-000000000000",
    subAccountId: "00000000-0000-0000-0000-000000000000",
    body: { reason: "some example string" },
  });
  // TODO: Handle 'response' of type SubAccount
} catch (err) {
  // TODO: Handle 'err' of type Subaccounts.SuspendSubAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subaccounts
  .suspendSubAccount({
    accountId: "00000000-0000-0000-0000-000000000000",
    subAccountId: "00000000-0000-0000-0000-000000000000",
    body: { reason: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SubAccount
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Parent account ID |
| <code>subAccountId</code> | <code>string</code> | Sub account ID |
| <code>body</code> | <code>[SuspendSubAccountRequest](src/models/suspend-sub-account-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subaccounts.suspendSubAccount(request)`

- **OnSuccess**: <code>[SubAccount](src/models/sub-account.ts)</code>
- **OnError**: throws <code>[Subaccounts.SuspendSubAccountError](src/resources/subaccounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subaccounts.suspendSubAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SubAccount, Subaccounts.SuspendSubAccountError&gt;</code>, with `result.value` of type <code>[SubAccount](src/models/sub-account.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>unpauseSubAccountDomain(request: Subaccounts.UnpauseSubAccountDomainRequest, options?: RequestOptions): ApiPromise&lt;Domain, Subaccounts.UnpauseSubAccountDomainError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lifts the pause on a domain of a sub account under the parent account, so that the domain can send again.
The call is idempotent: if sending from the domain is not paused, it changes nothing and returns the domain.
A change of the pause can take some minutes to apply to new email.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subaccounts.unpauseSubAccountDomain({
    accountId: "00000000-0000-0000-0000-000000000000",
    subAccountId: "00000000-0000-0000-0000-000000000000",
    domain: "example.com",
  });
  // TODO: Handle 'response' of type Domain
} catch (err) {
  // TODO: Handle 'err' of type Subaccounts.UnpauseSubAccountDomainError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subaccounts
  .unpauseSubAccountDomain({
    accountId: "00000000-0000-0000-0000-000000000000",
    subAccountId: "00000000-0000-0000-0000-000000000000",
    domain: "example.com",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Domain
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Parent account ID |
| <code>subAccountId</code> | <code>string</code> | Sub account ID |
| <code>domain</code> | <code>string</code> | Domain name |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subaccounts.unpauseSubAccountDomain(request)`

- **OnSuccess**: <code>[Domain](src/models/domain.ts)</code>
- **OnError**: throws <code>[Subaccounts.UnpauseSubAccountDomainError](src/resources/subaccounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subaccounts.unpauseSubAccountDomain(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Domain, Subaccounts.UnpauseSubAccountDomainError&gt;</code>, with `result.value` of type <code>[Domain](src/models/domain.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>unsuspendSubAccount(request: Subaccounts.UnsuspendSubAccountRequest, options?: RequestOptions): ApiPromise&lt;SubAccount, Subaccounts.UnsuspendSubAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Resumes sending on a paused sub account under the parent account

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subaccounts.unsuspendSubAccount({
    accountId: "00000000-0000-0000-0000-000000000000",
    subAccountId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type SubAccount
} catch (err) {
  // TODO: Handle 'err' of type Subaccounts.UnsuspendSubAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subaccounts
  .unsuspendSubAccount({
    accountId: "00000000-0000-0000-0000-000000000000",
    subAccountId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SubAccount
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Parent account ID |
| <code>subAccountId</code> | <code>string</code> | Sub account ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subaccounts.unsuspendSubAccount(request)`

- **OnSuccess**: <code>[SubAccount](src/models/sub-account.ts)</code>
- **OnError**: throws <code>[Subaccounts.UnsuspendSubAccountError](src/resources/subaccounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subaccounts.unsuspendSubAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SubAccount, Subaccounts.UnsuspendSubAccountError&gt;</code>, with `result.value` of type <code>[SubAccount](src/models/sub-account.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSubAccount(request: Subaccounts.UpdateSubAccountRequestParams, options?: RequestOptions): ApiPromise&lt;SubAccount, Subaccounts.UpdateSubAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a sub account's editable settings

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subaccounts.updateSubAccount({
    accountId: "00000000-0000-0000-0000-000000000000",
    subAccountId: "00000000-0000-0000-0000-000000000000",
    body: { name: "some example string" },
  });
  // TODO: Handle 'response' of type SubAccount
} catch (err) {
  // TODO: Handle 'err' of type Subaccounts.UpdateSubAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subaccounts
  .updateSubAccount({
    accountId: "00000000-0000-0000-0000-000000000000",
    subAccountId: "00000000-0000-0000-0000-000000000000",
    body: { name: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SubAccount
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Parent account ID |
| <code>subAccountId</code> | <code>string</code> | Sub account ID |
| <code>body</code> | <code>[UpdateSubAccountRequestUpdateSubAccountAnyOf](src/models/unions/update-sub-account-request-update-sub-account-any-of.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subaccounts.updateSubAccount(request)`

- **OnSuccess**: <code>[SubAccount](src/models/sub-account.ts)</code>
- **OnError**: throws <code>[Subaccounts.UpdateSubAccountError](src/resources/subaccounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subaccounts.updateSubAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SubAccount, Subaccounts.UpdateSubAccountError&gt;</code>, with `result.value` of type <code>[SubAccount](src/models/sub-account.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSubAccountApiKey(request: Subaccounts.UpdateSubAccountApiKeyRequest, options?: RequestOptions): ApiPromise&lt;ApiKey, Subaccounts.UpdateSubAccountApiKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the label and scopes for an API key owned by a sub account. Updated scopes are validated against the child account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subaccounts.updateSubAccountApiKey({
    accountId: "00000000-0000-0000-0000-000000000000",
    subAccountId: "00000000-0000-0000-0000-000000000000",
    keyId: "00000000-0000-0000-0000-000000000000",
    body: { label: "Updated bootstrap key" },
  });
  // TODO: Handle 'response' of type ApiKey
} catch (err) {
  // TODO: Handle 'err' of type Subaccounts.UpdateSubAccountApiKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subaccounts
  .updateSubAccountApiKey({
    accountId: "00000000-0000-0000-0000-000000000000",
    subAccountId: "00000000-0000-0000-0000-000000000000",
    keyId: "00000000-0000-0000-0000-000000000000",
    body: { label: "Updated bootstrap key" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiKey
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Parent account ID |
| <code>subAccountId</code> | <code>string</code> | Sub account ID |
| <code>keyId</code> | <code>string</code> | API key ID |
| <code>body</code> | <code>[UpdateApiKeyRequestUpdateApiKeyAnyOf](src/models/unions/update-api-key-request-update-api-key-any-of.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subaccounts.updateSubAccountApiKey(request)`

- **OnSuccess**: <code>[ApiKey](src/models/api-key.ts)</code>
- **OnError**: throws <code>[Subaccounts.UpdateSubAccountApiKeyError](src/resources/subaccounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subaccounts.updateSubAccountApiKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiKey, Subaccounts.UpdateSubAccountApiKeyError&gt;</code>, with `result.value` of type <code>[ApiKey](src/models/api-key.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Suppressions

> Source: [Suppressions](src/resources/suppressions.ts)

<details>
<summary><code>createSuppression(request: Suppressions.CreateSuppressionRequestParams, options?: RequestOptions): ApiPromise&lt;CreateSuppressionResponse, Suppressions.CreateSuppressionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new suppression for an email address

**Validation Requirements:**
- `email` must be a valid email address
- `expires_at` must be in RFC3339 format
- `domain` is optional - if not provided, applies to all account domains

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.suppressions.createSuppression({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { email: "user@example.com", expiresAt: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)) },
  });
  // TODO: Handle 'response' of type CreateSuppressionResponse
} catch (err) {
  // TODO: Handle 'err' of type Suppressions.CreateSuppressionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.suppressions
  .createSuppression({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { email: "user@example.com", expiresAt: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)) },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateSuppressionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>idempotencyKey?</code> | <code>string</code> | Optional idempotency key for safe request retries. Must be a unique string for each logical request.<br>An identical request with a completed stored outcome returns the original status and body. An in-progress<br>execution returns 409, a changed method/path/body returns 422, and a released 5xx execution may run again.<br>Keys for non-secret responses expire after 24 hours. API-key create responses include a one-time `secret_key`,<br>so successful encrypted replay responses for those operations expire after 5 minutes. |
| <code>body</code> | <code>[CreateSuppressionRequest](src/models/create-suppression-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.suppressions.createSuppression(request)`

- **OnSuccess**: <code>[CreateSuppressionResponse](src/models/create-suppression-response.ts)</code>
- **OnError**: throws <code>[Suppressions.CreateSuppressionError](src/resources/suppressions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.suppressions.createSuppression(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateSuppressionResponse, Suppressions.CreateSuppressionError&gt;</code>, with `result.value` of type <code>[CreateSuppressionResponse](src/models/create-suppression-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAllSuppressions(request: Suppressions.DeleteAllSuppressionsRequest, options?: RequestOptions): ApiPromise&lt;SuccessResponse, Suppressions.DeleteAllSuppressionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the account's suppressions, except protected ones. A suppression is
protected when the recipient made the decision themselves, by unsubscribing or by
reporting the message as spam; those are kept. The response message reports how
many were kept when any were.

**Query Parameters:**
- `domain`: Optional domain filter to delete suppressions for specific domain only

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.suppressions.deleteAllSuppressions({
    accountId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type SuccessResponse
} catch (err) {
  // TODO: Handle 'err' of type Suppressions.DeleteAllSuppressionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.suppressions
  .deleteAllSuppressions({ accountId: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SuccessResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>domain?</code> | <code>string</code> | Optional domain filter |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.suppressions.deleteAllSuppressions(request)`

- **OnSuccess**: <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: throws <code>[Suppressions.DeleteAllSuppressionsError](src/resources/suppressions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.suppressions.deleteAllSuppressions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SuccessResponse, Suppressions.DeleteAllSuppressionsError&gt;</code>, with `result.value` of type <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSuppression(request: Suppressions.DeleteSuppressionRequest, options?: RequestOptions): ApiPromise&lt;SuccessResponse, Suppressions.DeleteSuppressionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes suppressions for an email address

**Query Parameters:**
- `email`: Required email address to delete from suppression list
- `domain`: Optional domain filter to delete suppressions for specific domain only

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.suppressions.deleteSuppression({
    accountId: "00000000-0000-0000-0000-000000000000",
    email: "user@example.com",
  });
  // TODO: Handle 'response' of type SuccessResponse
} catch (err) {
  // TODO: Handle 'err' of type Suppressions.DeleteSuppressionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.suppressions
  .deleteSuppression({ accountId: "00000000-0000-0000-0000-000000000000", email: "user@example.com" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SuccessResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>email</code> | <code>string</code> | Email address |
| <code>domain?</code> | <code>string</code> | Optional domain filter |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.suppressions.deleteSuppression(request)`

- **OnSuccess**: <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: throws <code>[Suppressions.DeleteSuppressionError](src/resources/suppressions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.suppressions.deleteSuppression(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SuccessResponse, Suppressions.DeleteSuppressionError&gt;</code>, with `result.value` of type <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSuppressions(request: Suppressions.GetSuppressionsRequest, options?: RequestOptions): ApiPromise&lt;PaginatedSuppressionsResponse, Suppressions.GetSuppressionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of suppressions for the account

**Query Parameters:**
- `domain`: Filter by domain (optional)
- `email`: Filter by email (optional)
- `from_time`: Filter suppressions created after this time (RFC3339 format, optional)
- `to_time`: Filter suppressions created before this time (RFC3339 format, optional)
- `limit`: Maximum number of items to return (1-100, default: 100)
- `after`: Pagination cursor for the next page
- `before`: Pagination cursor for the previous page

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.suppressions.getSuppressions({
    accountId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type PaginatedSuppressionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Suppressions.GetSuppressionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.suppressions
  .getSuppressions({ accountId: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PaginatedSuppressionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>domain?</code> | <code>string</code> | Filter by domain |
| <code>email?</code> | <code>string</code> | Email address |
| <code>fromTime?</code> | <code>Date</code> (date-time) | Filter suppressions created after this time (RFC3339 format) |
| <code>toTime?</code> | <code>Date</code> (date-time) | Filter suppressions created before this time (RFC3339 format) |
| <code>limit?</code> | <code>number</code> | Maximum number of items to return (1-100)<br>**Default**: 100 |
| <code>after?</code> | <code>string</code> | Pagination cursor for the next page. Provide the value provided in `next_cursor` from the response. |
| <code>before?</code> | <code>string</code> | Pagination cursor for the previous page. Provide the value provided in `previous_cursor` from the response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.suppressions.getSuppressions(request)`

- **OnSuccess**: <code>[PaginatedSuppressionsResponse](src/models/paginated-suppressions-response.ts)</code>
- **OnError**: throws <code>[Suppressions.GetSuppressionsError](src/resources/suppressions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.suppressions.getSuppressions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PaginatedSuppressionsResponse, Suppressions.GetSuppressionsError&gt;</code>, with `result.value` of type <code>[PaginatedSuppressionsResponse](src/models/paginated-suppressions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Templates

> Source: [Templates](src/resources/templates.ts)

<details>
<summary><code>createTemplate(request: Templates.CreateTemplateRequestParams, options?: RequestOptions): ApiPromise&lt;Template, Templates.CreateTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a transactional template. Its fields go to its draft, as a
dashboard save does, so sends keep failing until it is published: pass
`publish: true` to publish it in the same request, or call Publish
Template.

`content.mjml` makes an `advanced` template and `content.html` an `html`
template. A template with neither must name its `editor`. The editor never
changes after create.

MJML is compiled in strict mode, and HTML must use full `https://` URLs
for its images and stylesheets: the API cannot upload files.

A create with `publish: true` and nothing to publish is refused and
creates nothing.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.templates.createTemplate({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { name: "some example string" },
  });
  // TODO: Handle 'response' of type Template
} catch (err) {
  // TODO: Handle 'err' of type Templates.CreateTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.templates
  .createTemplate({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: { name: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Template
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>idempotencyKey?</code> | <code>string</code> | Optional idempotency key for safe request retries. Must be a unique string for each logical request.<br>An identical request with a completed stored outcome returns the original status and body. An in-progress<br>execution returns 409, a changed method/path/body returns 422, and a released 5xx execution may run again.<br>Keys for non-secret responses expire after 24 hours. API-key create responses include a one-time `secret_key`,<br>so successful encrypted replay responses for those operations expire after 5 minutes. |
| <code>body</code> | <code>[CreateTemplateRequest](src/models/create-template-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.templates.createTemplate(request)`

- **OnSuccess**: <code>[Template](src/models/template.ts)</code>
- **OnError**: throws <code>[Templates.CreateTemplateError](src/resources/templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.templates.createTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Template, Templates.CreateTemplateError&gt;</code>, with `result.value` of type <code>[Template](src/models/template.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteTemplate(request: Templates.DeleteTemplateRequest, options?: RequestOptions): ApiPromise&lt;SuccessResponse, Templates.DeleteTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a transactional template, as the dashboard does. Sends of it fail
from then on, and a second delete answers 404.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.templates.deleteTemplate({
    accountId: "00000000-0000-0000-0000-000000000000",
    templateId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type SuccessResponse
} catch (err) {
  // TODO: Handle 'err' of type Templates.DeleteTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.templates
  .deleteTemplate({
    accountId: "00000000-0000-0000-0000-000000000000",
    templateId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SuccessResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>templateId</code> | <code>string</code> | Template ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.templates.deleteTemplate(request)`

- **OnSuccess**: <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: throws <code>[Templates.DeleteTemplateError](src/resources/templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.templates.deleteTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SuccessResponse, Templates.DeleteTemplateError&gt;</code>, with `result.value` of type <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>discardTemplateDraft(request: Templates.DiscardTemplateDraftRequest, options?: RequestOptions): ApiPromise&lt;Template, Templates.DiscardTemplateDraftError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Discards a template's draft, the changes saved in the dashboard or through
the API that are not published yet. A template with no draft is answered
as it is, so the request can be repeated safely.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.templates.discardTemplateDraft({
    accountId: "00000000-0000-0000-0000-000000000000",
    templateId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type Template
} catch (err) {
  // TODO: Handle 'err' of type Templates.DiscardTemplateDraftError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.templates
  .discardTemplateDraft({
    accountId: "00000000-0000-0000-0000-000000000000",
    templateId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Template
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>templateId</code> | <code>string</code> | Template ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.templates.discardTemplateDraft(request)`

- **OnSuccess**: <code>[Template](src/models/template.ts)</code>
- **OnError**: throws <code>[Templates.DiscardTemplateDraftError](src/resources/templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.templates.discardTemplateDraft(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Template, Templates.DiscardTemplateDraftError&gt;</code>, with `result.value` of type <code>[Template](src/models/template.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTemplate(request: Templates.GetTemplateRequest, options?: RequestOptions): ApiPromise&lt;Template, Templates.GetTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns one of the account's transactional templates: its published
copy, which is what a send uses, with its content and the variable list
a send has to satisfy. `has_draft` says whether changes are waiting to
be published; Get Template Draft returns them. A campaign design's ID
is not addressable here and answers 404.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.templates.getTemplate({
    accountId: "00000000-0000-0000-0000-000000000000",
    templateId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type Template
} catch (err) {
  // TODO: Handle 'err' of type Templates.GetTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.templates
  .getTemplate({
    accountId: "00000000-0000-0000-0000-000000000000",
    templateId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Template
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>templateId</code> | <code>string</code> | Template ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.templates.getTemplate(request)`

- **OnSuccess**: <code>[Template](src/models/template.ts)</code>
- **OnError**: throws <code>[Templates.GetTemplateError](src/resources/templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.templates.getTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Template, Templates.GetTemplateError&gt;</code>, with `result.value` of type <code>[Template](src/models/template.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTemplateDraft(request: Templates.GetTemplateDraftRequest, options?: RequestOptions): ApiPromise&lt;TemplateDraft, Templates.GetTemplateDraftError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a template's draft: the changes saved in the dashboard or
through the API that are not published yet. Sends use the published
copy, which Get Template returns, until the draft is published.

A template with no draft answers 404 `template has no draft`; its
`has_draft` is false.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.templates.getTemplateDraft({
    accountId: "00000000-0000-0000-0000-000000000000",
    templateId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type TemplateDraft
} catch (err) {
  // TODO: Handle 'err' of type Templates.GetTemplateDraftError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.templates
  .getTemplateDraft({
    accountId: "00000000-0000-0000-0000-000000000000",
    templateId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TemplateDraft
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>templateId</code> | <code>string</code> | Template ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.templates.getTemplateDraft(request)`

- **OnSuccess**: <code>[TemplateDraft](src/models/template-draft.ts)</code>
- **OnError**: throws <code>[Templates.GetTemplateDraftError](src/resources/templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.templates.getTemplateDraft(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TemplateDraft, Templates.GetTemplateDraftError&gt;</code>, with `result.value` of type <code>[TemplateDraft](src/models/template-draft.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTemplateVersion(request: Templates.GetTemplateVersionRequest, options?: RequestOptions): ApiPromise&lt;TemplateVersionDetail, Templates.GetTemplateVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns one published version of a template with its content.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.templates.getTemplateVersion({
    accountId: "00000000-0000-0000-0000-000000000000",
    templateId: "00000000-0000-0000-0000-000000000000",
    versionId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type TemplateVersionDetail
} catch (err) {
  // TODO: Handle 'err' of type Templates.GetTemplateVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.templates
  .getTemplateVersion({
    accountId: "00000000-0000-0000-0000-000000000000",
    templateId: "00000000-0000-0000-0000-000000000000",
    versionId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TemplateVersionDetail
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>templateId</code> | <code>string</code> | Template ID |
| <code>versionId</code> | <code>string</code> | Version ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.templates.getTemplateVersion(request)`

- **OnSuccess**: <code>[TemplateVersionDetail](src/models/template-version-detail.ts)</code>
- **OnError**: throws <code>[Templates.GetTemplateVersionError](src/resources/templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.templates.getTemplateVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TemplateVersionDetail, Templates.GetTemplateVersionError&gt;</code>, with `result.value` of type <code>[TemplateVersionDetail](src/models/template-version-detail.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTemplateVersions(request: Templates.ListTemplateVersionsRequest, options?: RequestOptions): ApiPromise&lt;TemplateVersionsResponse, Templates.ListTemplateVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a template's published versions, newest first, without their
content. Every publish of a draft makes a version. A template keeps its
50 most recent versions, so the list is not paginated. Get Template
Version returns one version with its content.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.templates.listTemplateVersions({
    accountId: "00000000-0000-0000-0000-000000000000",
    templateId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type TemplateVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Templates.ListTemplateVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.templates
  .listTemplateVersions({
    accountId: "00000000-0000-0000-0000-000000000000",
    templateId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TemplateVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>templateId</code> | <code>string</code> | Template ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.templates.listTemplateVersions(request)`

- **OnSuccess**: <code>[TemplateVersionsResponse](src/models/template-versions-response.ts)</code>
- **OnError**: throws <code>[Templates.ListTemplateVersionsError](src/resources/templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.templates.listTemplateVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TemplateVersionsResponse, Templates.ListTemplateVersionsError&gt;</code>, with `result.value` of type <code>[TemplateVersionsResponse](src/models/template-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTemplates(request: Templates.ListTemplatesRequest, options?: RequestOptions): ApiPromise&lt;PaginatedTemplatesResponse, Templates.ListTemplatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a cursor-paginated list of the account's transactional
templates, newest first. Campaign designs are a different resource and
never appear here. Each template is listed without its `content`; Get
Template returns it.

A template with no design yet is listed like any other; whether it can
be sent is the send's answer, not this one.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.templates.listTemplates({
    accountId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type PaginatedTemplatesResponse
} catch (err) {
  // TODO: Handle 'err' of type Templates.ListTemplatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.templates
  .listTemplates({ accountId: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PaginatedTemplatesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>limit?</code> | <code>number</code> | Maximum number of items to return (1-100)<br>**Default**: 100 |
| <code>after?</code> | <code>string</code> | Pagination cursor for the next page. Provide the value from `next_cursor` in the response. |
| <code>before?</code> | <code>string</code> | Pagination cursor for the previous page. Provide the value from `previous_cursor` in the response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.templates.listTemplates(request)`

- **OnSuccess**: <code>[PaginatedTemplatesResponse](src/models/paginated-templates-response.ts)</code>
- **OnError**: throws <code>[Templates.ListTemplatesError](src/resources/templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.templates.listTemplates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PaginatedTemplatesResponse, Templates.ListTemplatesError&gt;</code>, with `result.value` of type <code>[PaginatedTemplatesResponse](src/models/paginated-templates-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>publishTemplate(request: Templates.PublishTemplateRequest, options?: RequestOptions): ApiPromise&lt;Template, Templates.PublishTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Publishes a template's draft, so sends use it, and keeps it as a new
version. The whole draft is published, including changes made in the
dashboard. A template with no draft has nothing to publish and is answered
as it is when its published copy has a body, so the request can be
repeated safely.

The operation takes no request body; one sent is ignored.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.templates.publishTemplate({
    accountId: "00000000-0000-0000-0000-000000000000",
    templateId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
  });
  // TODO: Handle 'response' of type Template
} catch (err) {
  // TODO: Handle 'err' of type Templates.PublishTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.templates
  .publishTemplate({
    accountId: "00000000-0000-0000-0000-000000000000",
    templateId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Template
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>templateId</code> | <code>string</code> | Template ID |
| <code>idempotencyKey?</code> | <code>string</code> | Optional idempotency key for safe request retries. Must be a unique string for each logical request.<br>An identical request with a completed stored outcome returns the original status and body. An in-progress<br>execution returns 409, a changed method/path/body returns 422, and a released 5xx execution may run again.<br>Keys for non-secret responses expire after 24 hours. API-key create responses include a one-time `secret_key`,<br>so successful encrypted replay responses for those operations expire after 5 minutes. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.templates.publishTemplate(request)`

- **OnSuccess**: <code>[Template](src/models/template.ts)</code>
- **OnError**: throws <code>[Templates.PublishTemplateError](src/resources/templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.templates.publishTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Template, Templates.PublishTemplateError&gt;</code>, with `result.value` of type <code>[Template](src/models/template.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>restoreTemplateVersion(request: Templates.RestoreTemplateVersionRequestParams, options?: RequestOptions): ApiPromise&lt;Template, Templates.RestoreTemplateVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Restores a published version into the template's draft. With
`publish: true` the draft is then published, as Publish Template does;
a version the publish checks refuse is refused before the restore, and
the draft is left as it was.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.templates.restoreTemplateVersion({
    accountId: "00000000-0000-0000-0000-000000000000",
    templateId: "00000000-0000-0000-0000-000000000000",
    versionId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
  });
  // TODO: Handle 'response' of type Template
} catch (err) {
  // TODO: Handle 'err' of type Templates.RestoreTemplateVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.templates
  .restoreTemplateVersion({
    accountId: "00000000-0000-0000-0000-000000000000",
    templateId: "00000000-0000-0000-0000-000000000000",
    versionId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Template
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>templateId</code> | <code>string</code> | Template ID |
| <code>versionId</code> | <code>string</code> | Version ID |
| <code>idempotencyKey?</code> | <code>string</code> | Optional idempotency key for safe request retries. Must be a unique string for each logical request.<br>An identical request with a completed stored outcome returns the original status and body. An in-progress<br>execution returns 409, a changed method/path/body returns 422, and a released 5xx execution may run again.<br>Keys for non-secret responses expire after 24 hours. API-key create responses include a one-time `secret_key`,<br>so successful encrypted replay responses for those operations expire after 5 minutes. |
| <code>body?</code> | <code>[RestoreTemplateVersionRequest](src/models/restore-template-version-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.templates.restoreTemplateVersion(request)`

- **OnSuccess**: <code>[Template](src/models/template.ts)</code>
- **OnError**: throws <code>[Templates.RestoreTemplateVersionError](src/resources/templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.templates.restoreTemplateVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Template, Templates.RestoreTemplateVersionError&gt;</code>, with `result.value` of type <code>[Template](src/models/template.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateTemplate(request: Templates.UpdateTemplateRequestParams, options?: RequestOptions): ApiPromise&lt;Template, Templates.UpdateTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes a transactional template. Every field but `name` goes to the
template's draft, the same draft the dashboard edits, and sends use the
published copy until the draft is published: pass `publish: true`, or call
Publish Template. A publish publishes the whole draft, including changes
made in the dashboard. A draft that ends up equal to the published copy is
not kept, and a request that changes nothing changes nothing, so the same
request can be repeated safely.

`name` is not drafted: it changes when the request succeeds, as its last
step. A field the request leaves out is neither changed nor checked,
apart from a custom text kept beside a new design (see
`TemplateContentInput`).

When the template changes in the dashboard or through another request
while this one writes it, the request applies its fields again over the
new draft. It answers 503 when that keeps happening; retry it.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.templates.updateTemplate({
    accountId: "00000000-0000-0000-0000-000000000000",
    templateId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: {},
  });
  // TODO: Handle 'response' of type Template
} catch (err) {
  // TODO: Handle 'err' of type Templates.UpdateTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.templates
  .updateTemplate({
    accountId: "00000000-0000-0000-0000-000000000000",
    templateId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: {},
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Template
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>templateId</code> | <code>string</code> | Template ID |
| <code>idempotencyKey?</code> | <code>string</code> | Optional idempotency key for safe request retries. Must be a unique string for each logical request.<br>An identical request with a completed stored outcome returns the original status and body. An in-progress<br>execution returns 409, a changed method/path/body returns 422, and a released 5xx execution may run again.<br>Keys for non-secret responses expire after 24 hours. API-key create responses include a one-time `secret_key`,<br>so successful encrypted replay responses for those operations expire after 5 minutes. |
| <code>body</code> | <code>[UpdateTemplateRequest](src/models/update-template-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.templates.updateTemplate(request)`

- **OnSuccess**: <code>[Template](src/models/template.ts)</code>
- **OnError**: throws <code>[Templates.UpdateTemplateError](src/resources/templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.templates.updateTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Template, Templates.UpdateTemplateError&gt;</code>, with `result.value` of type <code>[Template](src/models/template.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Utility

> Source: [Utility](src/resources/utility.ts)

<details>
<summary><code>ping(options?: RequestOptions): ApiPromise&lt;SuccessResponse, Utility.PingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Health check endpoint that returns a simple pong response

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.utility.ping();
  // TODO: Handle 'response' of type SuccessResponse
} catch (err) {
  // TODO: Handle 'err' of type Utility.PingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.utility.ping().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SuccessResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.utility.ping()`

- **OnSuccess**: <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: throws <code>[Utility.PingError](src/resources/utility.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.utility.ping().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SuccessResponse, Utility.PingError&gt;</code>, with `result.value` of type <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Webhooks

> Source: [Webhooks](src/resources/webhooks.ts)

<details>
<summary><code>createWebhook(request: Webhooks.CreateWebhookRequestParams, options?: RequestOptions): ApiPromise&lt;CreatedWebhook, Webhooks.CreateWebhookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new webhook for event notifications. A `scoped` webhook
requires at least one domain and the key must have write permission for
every supplied domain. A `global` webhook requires
`webhooks:write:all`; supplied domains are accepted but ignored, and
the response contains `domains: []`.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.createWebhook({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: {
      name: "some example string",
      url: "https://example.com",
      scope: ScopeAhaSendApiV2WebhooksApi.Global,
    },
  });
  // TODO: Handle 'response' of type CreatedWebhook
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.CreateWebhookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks
  .createWebhook({
    accountId: "00000000-0000-0000-0000-000000000000",
    idempotencyKey: "user-12345-create-domain-20240101",
    body: {
      name: "some example string",
      url: "https://example.com",
      scope: ScopeAhaSendApiV2WebhooksApi.Global,
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreatedWebhook
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>idempotencyKey?</code> | <code>string</code> | Optional idempotency key for safe request retries. Must be a unique string for each logical request.<br>An identical request with a completed stored outcome returns the original status and body. An in-progress<br>execution returns 409, a changed method/path/body returns 422, and a released 5xx execution may run again.<br>Keys for non-secret responses expire after 24 hours. API-key create responses include a one-time `secret_key`,<br>so successful encrypted replay responses for those operations expire after 5 minutes. |
| <code>body</code> | <code>[CreateWebhookRequest](src/models/create-webhook-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.createWebhook(request)`

- **OnSuccess**: <code>[CreatedWebhook](src/models/created-webhook.ts)</code>
- **OnError**: throws <code>[Webhooks.CreateWebhookError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.createWebhook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreatedWebhook, Webhooks.CreateWebhookError&gt;</code>, with `result.value` of type <code>[CreatedWebhook](src/models/created-webhook.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteWebhook(request: Webhooks.DeleteWebhookRequest, options?: RequestOptions): ApiPromise&lt;SuccessResponse, Webhooks.DeleteWebhookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a webhook. Access requires the global delete role or a delete
role matching at least one associated domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.deleteWebhook({
    accountId: "00000000-0000-0000-0000-000000000000",
    webhookId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type SuccessResponse
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.DeleteWebhookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks
  .deleteWebhook({
    accountId: "00000000-0000-0000-0000-000000000000",
    webhookId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SuccessResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>webhookId</code> | <code>string</code> | Webhook ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.deleteWebhook(request)`

- **OnSuccess**: <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: throws <code>[Webhooks.DeleteWebhookError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.deleteWebhook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SuccessResponse, Webhooks.DeleteWebhookError&gt;</code>, with `result.value` of type <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getWebhook(request: Webhooks.GetWebhookRequest, options?: RequestOptions): ApiPromise&lt;Webhook, Webhooks.GetWebhookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a specific webhook by ID. Access requires the global read role
or a read role matching at least one associated domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.getWebhook({
    accountId: "00000000-0000-0000-0000-000000000000",
    webhookId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type Webhook
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.GetWebhookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks
  .getWebhook({
    accountId: "00000000-0000-0000-0000-000000000000",
    webhookId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Webhook
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>webhookId</code> | <code>string</code> | Webhook ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.getWebhook(request)`

- **OnSuccess**: <code>[Webhook](src/models/webhook.ts)</code>
- **OnError**: throws <code>[Webhooks.GetWebhookError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.getWebhook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Webhook, Webhooks.GetWebhookError&gt;</code>, with `result.value` of type <code>[Webhook](src/models/webhook.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getWebhooks(request: Webhooks.GetWebhooksRequest, options?: RequestOptions): ApiPromise&lt;PaginatedWebhooksResponse, Webhooks.GetWebhooksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of webhooks for the account

The global read role sees all webhooks. Domain-scoped read roles return
only webhooks associated with at least one authorized domain.

**Query Parameters:**
- `enabled`: Filter by enabled status
- Event filters: `on_reception`, `on_delivered`, `on_transient_error`, `on_failed`, `on_bounced`, `on_suppressed`, `on_opened`, `on_clicked`, `on_suppression_created`, `on_dns_error`
- `limit`: Maximum number of items to return (1-100, default: 100)
- `after`: Pagination cursor for the next page
- `before`: Pagination cursor for the previous page

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.getWebhooks({ accountId: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type PaginatedWebhooksResponse
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.GetWebhooksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks
  .getWebhooks({ accountId: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PaginatedWebhooksResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>enabled?</code> | <code>boolean</code> | Filter by enabled status |
| <code>onReception?</code> | <code>boolean</code> | Filter by reception event trigger |
| <code>onDelivered?</code> | <code>boolean</code> | Filter by delivery event trigger |
| <code>onTransientError?</code> | <code>boolean</code> | Filter by transient error event trigger |
| <code>onFailed?</code> | <code>boolean</code> | Filter by failure event trigger |
| <code>onBounced?</code> | <code>boolean</code> | Filter by bounce event trigger |
| <code>onSuppressed?</code> | <code>boolean</code> | Filter by suppression event trigger |
| <code>onOpened?</code> | <code>boolean</code> | Filter by open event trigger |
| <code>onClicked?</code> | <code>boolean</code> | Filter by click event trigger |
| <code>onSuppressionCreated?</code> | <code>boolean</code> | Filter by suppression creation event trigger |
| <code>onDnsError?</code> | <code>boolean</code> | Filter by DNS error event trigger |
| <code>limit?</code> | <code>number</code> | Maximum number of items to return (1-100)<br>**Default**: 100 |
| <code>after?</code> | <code>string</code> | Pagination cursor for the next page. Provide the value provided in `next_cursor` from the response. |
| <code>before?</code> | <code>string</code> | Pagination cursor for the previous page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.getWebhooks(request)`

- **OnSuccess**: <code>[PaginatedWebhooksResponse](src/models/paginated-webhooks-response.ts)</code>
- **OnError**: throws <code>[Webhooks.GetWebhooksError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.getWebhooks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PaginatedWebhooksResponse, Webhooks.GetWebhooksError&gt;</code>, with `result.value` of type <code>[PaginatedWebhooksResponse](src/models/paginated-webhooks-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateWebhook(request: Webhooks.UpdateWebhookRequestParams, options?: RequestOptions): ApiPromise&lt;Webhook, Webhooks.UpdateWebhookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing webhook. Omitted or null fields are unchanged.
Omitted/null `domains` preserves associations, while `[]` clears the
associations of a resulting-scoped webhook. Moving from global to
scoped requires a non-empty `domains` array in the same request. Moving
to global clears associations and ignores supplied domains.

A domain-scoped key must be authorized for the existing webhook and
every newly supplied domain; changing to global requires
`webhooks:write:all`.

**Note:** The webhook secret is not updatable

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.updateWebhook({
    accountId: "00000000-0000-0000-0000-000000000000",
    webhookId: "00000000-0000-0000-0000-000000000000",
    body: {},
  });
  // TODO: Handle 'response' of type Webhook
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.UpdateWebhookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks
  .updateWebhook({
    accountId: "00000000-0000-0000-0000-000000000000",
    webhookId: "00000000-0000-0000-0000-000000000000",
    body: {},
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Webhook
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>webhookId</code> | <code>string</code> | Webhook ID |
| <code>body</code> | <code>[UpdateWebhookRequest](src/models/update-webhook-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.updateWebhook(request)`

- **OnSuccess**: <code>[Webhook](src/models/webhook.ts)</code>
- **OnError**: throws <code>[Webhooks.UpdateWebhookError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.updateWebhook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Webhook, Webhooks.UpdateWebhookError&gt;</code>, with `result.value` of type <code>[Webhook](src/models/webhook.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AhasendError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

