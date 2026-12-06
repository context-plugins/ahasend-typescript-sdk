import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

/**
 * A partial contact update. Omitted or null scalar fields and a null attributes object leave stored
 * values unchanged. A present attributes object is merged; a null member removes that attribute
 * key.
 */
export type UpdateContactRequest = {
  email?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  status?: Status | null;
  statusReason?: string | null;
  unsubscribed?: boolean | null;
  attributes?: Record<string, unknown> | null;
};

const updateContactRequestProperties: s.Shape<UpdateContactRequest> = {
  email: s.optionalNullable(s.string()),
  firstName: s.optionalNullable(s.string()),
  lastName: s.optionalNullable(s.string()),
  status: s.optionalNullable(s.lazy(() => statusSchema)),
  statusReason: s.optionalNullable(s.string()),
  unsubscribed: s.optionalNullable(s.boolean()),
  attributes: s.optionalNullable(s.record(s.string(), s.unknown())),
  _keysMap: {
    firstName: "first_name",
    lastName: "last_name",
    statusReason: "status_reason",
  },
};

export const updateContactRequestInternalSchema: Schema<UpdateContactRequest> =
  s.object<UpdateContactRequest>(updateContactRequestProperties);

export const updateContactRequestSchema: Schema<UpdateContactRequest> = s.lazySchema(() =>
  s.object<UpdateContactRequest>({
    ...updateContactRequestProperties,
    email: s.optionalNullable(s.string().check(s.email())),
  }),
);
