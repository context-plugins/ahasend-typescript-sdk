import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  batchUpsertContactInputInternalSchema,
  batchUpsertContactInputSchema,
  type BatchUpsertContactInput,
} from "./batch-upsert-contact-input.js";

export type BatchUpsertContactsRequest = {
  data: BatchUpsertContactInput[];
};

const batchUpsertContactsRequestProperties: s.Shape<BatchUpsertContactsRequest> = {
  data: s.array(s.lazy(() => batchUpsertContactInputInternalSchema)),
};

export const batchUpsertContactsRequestInternalSchema: Schema<BatchUpsertContactsRequest> =
  s.object<BatchUpsertContactsRequest>(batchUpsertContactsRequestProperties);

export const batchUpsertContactsRequestSchema: Schema<BatchUpsertContactsRequest> = s.lazySchema(() =>
  s.object<BatchUpsertContactsRequest>({
    ...batchUpsertContactsRequestProperties,
    data: s.array(s.lazy(() => batchUpsertContactInputSchema)).check(s.minLength(1), s.maxLength(1000)),
  }),
);
