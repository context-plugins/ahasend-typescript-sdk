import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { paginationInfoSchema, type PaginationInfo } from "./pagination-info.js";
import { smtpCredentialSchema, type SmtpCredential } from "./smtp-credential.js";

export type PaginatedSmtpCredentialsResponse = {
  /** Object type identifier @default "list" */
  object?: "list";
  /** Array of SMTP credentials */
  data: SmtpCredential[];
  pagination: PaginationInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paginatedSmtpCredentialsResponseSchema: Schema<PaginatedSmtpCredentialsResponse> =
  s.object<PaginatedSmtpCredentialsResponse>(
    {
      object: s.defaulted(s.literal("list"), "list"),
      data: s.array(s.lazy(() => smtpCredentialSchema)),
      pagination: paginationInfoSchema,
    },
    { additionalProperties: s.json() },
  );
