import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scopeVariantWghoqaSchema, type ScopeVariantWghoqa } from "./scope-variant-wghoqa.js";

export type CreatedSmtpCredential = {
  /** Object type identifier @default "credential_smtp" */
  object?: "credential_smtp";
  /** Unique identifier for the SMTP credential */
  id: string;
  /** When the credential was created */
  createdAt: Date;
  /** When the credential was last updated */
  updatedAt: Date;
  /** Credential name */
  name: string;
  /** SMTP username */
  username: string;
  /** Whether this is a sandbox credential */
  sandbox: boolean;
  /** Credential scope */
  scope: ScopeVariantWghoqa;
  /**
   * Domains this credential can send from. Always present; global credentials return an empty
   * array.
   */
  domains: string[];
  /** SMTP password. Returned only when the credential is created. */
  password: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createdSmtpCredentialSchema: Schema<CreatedSmtpCredential> = s.object<CreatedSmtpCredential>(
  {
    object: s.defaulted(s.literal("credential_smtp"), "credential_smtp"),
    id: s.string(),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    name: s.string(),
    username: s.string(),
    sandbox: s.boolean(),
    scope: scopeVariantWghoqaSchema,
    domains: s.array(s.string()),
    password: s.string(),
    _keysMap: {
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  },
  { additionalProperties: s.json() },
);
