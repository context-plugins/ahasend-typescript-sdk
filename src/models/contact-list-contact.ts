import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";
import { jsonValueContactSchema, type JsonValueContact } from "./unions/json-value-contact.js";
import { validationStatusSchema, type ValidationStatus } from "./validation-status.js";

/**
 * The whole contact. Present only on `GET /v2/accounts/{account_id}/lists/{list_id}/contacts` with
 * `include_contacts=true`.
 */
export type ContactListContact = {
  /** Object type identifier @default "contact" */
  object?: "contact";
  /** Unique identifier for the contact */
  id: string;
  /** When the contact was created */
  createdAt: Date;
  /** When the contact was last updated */
  updatedAt: Date;
  /** Normalized contact email address */
  email: string;
  firstName: string;
  lastName: string;
  status: Status;
  statusReason: string;
  unsubscribed: boolean;
  unsubscribedAt: Date | null;
  attributes: Record<string, JsonValueContact>;
  validationStatus: ValidationStatus;
  lastValidatedAt: Date | null;
};

const contactListContactProperties: s.Shape<ContactListContact> = {
  object: s.defaulted(s.literal("contact"), "contact"),
  id: s.string(),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  email: s.string(),
  firstName: s.string(),
  lastName: s.string(),
  status: statusSchema,
  statusReason: s.string(),
  unsubscribed: s.boolean(),
  unsubscribedAt: s.nullable(s.dateTime()),
  attributes: s.record(
    s.string(),
    s.lazy(() => jsonValueContactSchema),
  ),
  validationStatus: validationStatusSchema,
  lastValidatedAt: s.nullable(s.dateTime()),
  _keysMap: {
    createdAt: "created_at",
    updatedAt: "updated_at",
    firstName: "first_name",
    lastName: "last_name",
    statusReason: "status_reason",
    unsubscribedAt: "unsubscribed_at",
    validationStatus: "validation_status",
    lastValidatedAt: "last_validated_at",
  },
};

export const contactListContactInternalSchema: Schema<ContactListContact> = s.object<ContactListContact>(
  contactListContactProperties,
);

export const contactListContactSchema: Schema<ContactListContact> = s.lazySchema(() =>
  s.object<ContactListContact>({
    ...contactListContactProperties,
    email: s.string().check(s.email()),
  }),
);
