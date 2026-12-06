import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

/**
 * One create-or-update input. On update, omitted or null scalar fields leave stored values
 * unchanged. On create, omitted or null fields use the same defaults as `CreateContactRequest`. A
 * present attributes object is merged and null attribute members remove existing keys.
 */
export type BatchUpsertContactInput = {
  /** Contact email; trimmed and lowercased before duplicate classification */
  email: string;
  firstName?: string | null;
  lastName?: string | null;
  status?: Status | null;
  statusReason?: string | null;
  unsubscribed?: boolean | null;
  /** A present object is merged; null members remove existing keys. */
  attributes?: Record<string, unknown> | null;
};

const batchUpsertContactInputProperties: s.Shape<BatchUpsertContactInput> = {
  email: s.string(),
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

export const batchUpsertContactInputInternalSchema: Schema<BatchUpsertContactInput> =
  s.object<BatchUpsertContactInput>(batchUpsertContactInputProperties);

export const batchUpsertContactInputSchema: Schema<BatchUpsertContactInput> = s.lazySchema(() =>
  s.object<BatchUpsertContactInput>({
    ...batchUpsertContactInputProperties,
    email: s.string().check(s.email()),
  }),
);
