import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  statusCreateContactRequestSchema,
  type StatusCreateContactRequest,
} from "./status-create-contact-request.js";
import {
  canonicalContactAttributeValueSchema,
  type CanonicalContactAttributeValue,
} from "./unions/canonical-contact-attribute-value.js";

/**
 * Creates an account-global contact without list membership. Writable attribute keys and types are
 * derived from definitions managed in the dashboard. Validation metadata, membership, and activity
 * are not writable.
 */
export type CreateContactRequest = {
  /** Contact email; trimmed and lowercased before persistence */
  email: string;
  firstName?: string | null;
  lastName?: string | null;
  /** Defaults to `enabled` when omitted or null */
  status?: StatusCreateContactRequest | null;
  statusReason?: string | null;
  /** Only `true` creates an initial UTC unsubscription timestamp */
  unsubscribed?: boolean | null;
  /**
   * Values are validated against dashboard-managed account attribute definitions. Attribute members
   * cannot be null.
   */
  attributes?: Record<string, CanonicalContactAttributeValue> | null;
};

const createContactRequestProperties: s.Shape<CreateContactRequest> = {
  email: s.string(),
  firstName: s.optionalNullable(s.string()),
  lastName: s.optionalNullable(s.string()),
  status: s.optionalNullable(s.lazy(() => statusCreateContactRequestSchema)),
  statusReason: s.optionalNullable(s.string()),
  unsubscribed: s.optionalNullable(s.boolean()),
  attributes: s.optionalNullable(
    s.record(
      s.string(),
      s.lazy(() => canonicalContactAttributeValueSchema),
    ),
  ),
  _keysMap: {
    firstName: "first_name",
    lastName: "last_name",
    statusReason: "status_reason",
  },
};

export const createContactRequestInternalSchema: Schema<CreateContactRequest> =
  s.object<CreateContactRequest>(createContactRequestProperties);

export const createContactRequestSchema: Schema<CreateContactRequest> = s.lazySchema(() =>
  s.object<CreateContactRequest>({
    ...createContactRequestProperties,
    email: s.string().check(s.email()),
  }),
);
