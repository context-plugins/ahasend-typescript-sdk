import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";
import { jsonValueContactSchema, type JsonValueContact } from "./unions/json-value-contact.js";
import { validationStatusSchema, type ValidationStatus } from "./validation-status.js";

/**
 * Public contact projection. Attribute reads are legacy-safe: values can contain null, booleans,
 * numbers, strings, arrays, or nested objects even though new writes accept only canonical
 * dashboard-defined values.
 */
export type ContactAhaSendApiV2ListsApi = {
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

const contactAhaSendApiV2ListsApiProperties: s.Shape<ContactAhaSendApiV2ListsApi> = {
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

export const contactAhaSendApiV2ListsApiInternalSchema: Schema<ContactAhaSendApiV2ListsApi> =
  s.object<ContactAhaSendApiV2ListsApi>(contactAhaSendApiV2ListsApiProperties);

export const contactAhaSendApiV2ListsApiSchema: Schema<ContactAhaSendApiV2ListsApi> = s.lazySchema(() =>
  s.object<ContactAhaSendApiV2ListsApi>({
    ...contactAhaSendApiV2ListsApiProperties,
    email: s.string().check(s.email()),
  }),
);
