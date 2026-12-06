import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  listContactBatchListContactResultInternalSchema,
  listContactBatchListContactResultSchema,
  type ListContactBatchListContactResult,
} from "./list-contact-batch-list-contact-result.js";
import {
  outcomeAhaSendApiV2ListsApiSchema,
  type OutcomeAhaSendApiV2ListsApi,
} from "./outcome-aha-send-api-v2-lists-api.js";

/**
 * One entry's outcome. `position` is the entry's index in the request array and the only handle an
 * entry that named no single identifier carries.
 */
export type BatchListContactResult = {
  position: number;
  /**
   * The normalized input email, echoed only when the entry named one identifier and it decoded to a
   * non-empty string. An entry whose `email` was not a string or was empty once trimmed, and one
   * naming both identifiers, carry `position` alone.
   */
  email?: string;
  /** The input contact ID, echoed only when the entry named one that parsed as a UUID. */
  id?: string;
  /**
   * `added` created the membership, `already_member` found one and left it untouched whatever its
   * status, `not_found` matched no contact in this account, and `invalid` was decidable from the
   * payload alone.
   */
  outcome: OutcomeAhaSendApiV2ListsApi;
  /**
   * The membership, present on `added` and on `already_member`, where it is the row as it stands.
   */
  membership?: ListContactBatchListContactResult;
  /** Caller-safe reason present only on `not_found` and `invalid` */
  reason?: string;
};

const batchListContactResultProperties: s.Shape<BatchListContactResult> = {
  position: s.int(),
  email: s.optional(s.string()),
  id: s.optional(s.string()),
  outcome: outcomeAhaSendApiV2ListsApiSchema,
  membership: s.optional(s.lazy(() => listContactBatchListContactResultInternalSchema)),
  reason: s.optional(s.string()),
};

export const batchListContactResultInternalSchema: Schema<BatchListContactResult> =
  s.object<BatchListContactResult>(batchListContactResultProperties);

export const batchListContactResultSchema: Schema<BatchListContactResult> = s.lazySchema(() =>
  s.object<BatchListContactResult>({
    ...batchListContactResultProperties,
    position: s.int().check(s.gte(0)),
    membership: s.optional(s.lazy(() => listContactBatchListContactResultSchema)),
  }),
);
