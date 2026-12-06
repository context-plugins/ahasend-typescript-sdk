import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** The addresses to send a test to. */
export type TestCampaignRequest = {
  /**
   * 1 to 5 addresses, counted after addresses that differ only in case are dropped. An entry may
   * carry a display name, such as `Ann <ann@example.com>`; the test goes to the address alone.
   */
  to: string[];
};

const testCampaignRequestProperties: s.Shape<TestCampaignRequest> = {
  to: s.array(s.string()),
};

export const testCampaignRequestInternalSchema: Schema<TestCampaignRequest> = s.object<TestCampaignRequest>(
  testCampaignRequestProperties,
);

export const testCampaignRequestSchema: Schema<TestCampaignRequest> = s.lazySchema(() =>
  s.object<TestCampaignRequest>({
    ...testCampaignRequestProperties,
    to: s.array(s.string()).check(s.minLength(1)),
  }),
);
