import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  subscriptionStatusUpsertListContactRequestSchema,
  type SubscriptionStatusUpsertListContactRequest,
} from "./subscription-status-upsert-list-contact-request.js";

/**
 * Names at most `subscription_status`. An empty object is legal and names no status: on a new
 * membership that means `confirmed`, and on one that already exists it leaves the stored status
 * exactly as it is. A property that is not writable is rejected with 400 naming it.
 */
export type UpsertListContactRequest = {
  /**
   * Null and omission are one case and name no status. `complained` is the mailbox provider's
   * verdict rather than the caller's and is rejected with 400.
   */
  subscriptionStatus?: SubscriptionStatusUpsertListContactRequest | null;
};

export const upsertListContactRequestSchema: Schema<UpsertListContactRequest> =
  s.object<UpsertListContactRequest>({
    subscriptionStatus: s.optionalNullable(s.lazy(() => subscriptionStatusUpsertListContactRequestSchema)),
    _keysMap: {
      subscriptionStatus: "subscription_status",
    },
  });
