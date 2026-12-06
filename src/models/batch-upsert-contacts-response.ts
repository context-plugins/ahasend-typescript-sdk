import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  batchContactResultInternalSchema,
  batchContactResultSchema,
  type BatchContactResult,
} from "./batch-contact-result.js";

export type BatchUpsertContactsResponse = {
  /** @default "list" */
  object?: "list";
  created: number;
  updated: number;
  failed: number;
  data: BatchContactResult[];
};

const batchUpsertContactsResponseProperties: s.Shape<BatchUpsertContactsResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  created: s.int(),
  updated: s.int(),
  failed: s.int(),
  data: s.array(s.lazy(() => batchContactResultInternalSchema)),
};

export const batchUpsertContactsResponseInternalSchema: Schema<BatchUpsertContactsResponse> =
  s.object<BatchUpsertContactsResponse>(batchUpsertContactsResponseProperties);

export const batchUpsertContactsResponseSchema: Schema<BatchUpsertContactsResponse> = s.lazySchema(() =>
  s.object<BatchUpsertContactsResponse>({
    ...batchUpsertContactsResponseProperties,
    created: s.int().check(s.gte(0)),
    updated: s.int().check(s.gte(0)),
    failed: s.int().check(s.gte(0)),
    data: s.array(s.lazy(() => batchContactResultSchema)),
  }),
);
