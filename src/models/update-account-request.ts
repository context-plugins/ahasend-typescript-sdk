import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateAccountRequest = {
  /** Account name */
  name?: string;
  /**
   * Account website. A domain such as `acme.com`, or an http(s) URL such as `https://acme.com`,
   * which is reduced to its host before it is stored
   */
  website?: string;
  /** Account description (used for account verification) */
  about?: string;
  /** Default open tracking setting */
  trackOpens?: boolean;
  /** Default click tracking setting */
  trackClicks?: boolean;
  /** Whether to reject bad recipients */
  rejectBadRecipients?: boolean;
  /** Whether to reject mistyped recipients */
  rejectMistypedRecipients?: boolean;
  /** Default message metadata retention in days */
  messageMetadataRetention?: number;
  /** Default message data retention in days */
  messageDataRetention?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const updateAccountRequestProperties: s.Shape<UpdateAccountRequest> = {
  name: s.optional(s.string()),
  website: s.optional(s.string()),
  about: s.optional(s.string()),
  trackOpens: s.optional(s.boolean()),
  trackClicks: s.optional(s.boolean()),
  rejectBadRecipients: s.optional(s.boolean()),
  rejectMistypedRecipients: s.optional(s.boolean()),
  messageMetadataRetention: s.optional(s.int()),
  messageDataRetention: s.optional(s.int()),
  _keysMap: {
    trackOpens: "track_opens",
    trackClicks: "track_clicks",
    rejectBadRecipients: "reject_bad_recipients",
    rejectMistypedRecipients: "reject_mistyped_recipients",
    messageMetadataRetention: "message_metadata_retention",
    messageDataRetention: "message_data_retention",
  },
};

export const updateAccountRequestInternalSchema: Schema<UpdateAccountRequest> =
  s.object<UpdateAccountRequest>(updateAccountRequestProperties, { additionalProperties: s.json() });

export const updateAccountRequestSchema: Schema<UpdateAccountRequest> = s.lazySchema(() =>
  s.object<UpdateAccountRequest>(
    {
      ...updateAccountRequestProperties,
      name: s.optional(s.string().check(s.maxLength(255))),
      website: s.optional(s.string().check(s.maxLength(255))),
      messageMetadataRetention: s.optional(s.int().check(s.gte(1), s.lte(30))),
      messageDataRetention: s.optional(s.int().check(s.gte(0), s.lte(30))),
    },
    { additionalProperties: s.json() },
  ),
);
