import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scopeSchema, type Scope } from "./scope.js";

export type CreateSmtpCredentialRequest = {
  /** Credential name */
  name: string;
  /** Whether this is a sandbox credential @default false */
  sandbox?: boolean;
  /** Credential scope - "global" or "scoped" */
  scope: Scope;
  /**
   * For `scoped`, a non-empty array is required. For `global`, this may be omitted, null, empty, or
   * non-empty; supplied values are accepted but ignored.
   */
  domains?: string[] | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createSmtpCredentialRequestProperties: s.Shape<CreateSmtpCredentialRequest> = {
  name: s.string(),
  sandbox: s.defaulted(s.boolean(), false),
  scope: scopeSchema,
  domains: s.optionalNullable(s.array(s.string())),
};

export const createSmtpCredentialRequestInternalSchema: Schema<CreateSmtpCredentialRequest> =
  s.object<CreateSmtpCredentialRequest>(createSmtpCredentialRequestProperties, {
    additionalProperties: s.json(),
  });

export const createSmtpCredentialRequestSchema: Schema<CreateSmtpCredentialRequest> = s.lazySchema(() =>
  s.object<CreateSmtpCredentialRequest>(
    {
      ...createSmtpCredentialRequestProperties,
      name: s.string().check(s.maxLength(255)),
    },
    { additionalProperties: s.json() },
  ),
);
