import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  batchAddListContactInputInternalSchema,
  batchAddListContactInputSchema,
  type BatchAddListContactInput,
} from "./batch-add-list-contact-input.js";

export type BatchAddListContactsRequest = {
  data: BatchAddListContactInput[];
};

const batchAddListContactsRequestProperties: s.Shape<BatchAddListContactsRequest> = {
  data: s.array(s.lazy(() => batchAddListContactInputInternalSchema)),
};

export const batchAddListContactsRequestInternalSchema: Schema<BatchAddListContactsRequest> =
  s.object<BatchAddListContactsRequest>(batchAddListContactsRequestProperties);

export const batchAddListContactsRequestSchema: Schema<BatchAddListContactsRequest> = s.lazySchema(() =>
  s.object<BatchAddListContactsRequest>({
    ...batchAddListContactsRequestProperties,
    data: s.array(s.lazy(() => batchAddListContactInputSchema)).check(s.minLength(1), s.maxLength(1000)),
  }),
);
