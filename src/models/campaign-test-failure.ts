import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** An address the mail server refused. */
export type CampaignTestFailure = {
  /** The address as the mail server reported it, which can be one the request did not hold. */
  email: string;
  /** Why the address was refused */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const campaignTestFailureSchema: Schema<CampaignTestFailure> = s.object<CampaignTestFailure>(
  {
    email: s.string(),
    message: s.string(),
  },
  { additionalProperties: s.json() },
);
