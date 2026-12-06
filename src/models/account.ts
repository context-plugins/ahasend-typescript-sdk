import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Account = {
  /** Object type identifier @default "account" */
  object?: "account";
  /** Unique identifier for the account */
  id: string;
  /** Parent account ID when this account is a sub account */
  parentAccountId: string | null;
  /** When the account was created */
  createdAt: Date;
  /** When the account was last updated */
  updatedAt: Date;
  /** Account name */
  name: string;
  /** Account website, stored as a bare domain such as `acme.com` */
  website: string;
  /** Account description */
  about: string;
  /** Default open tracking setting */
  trackOpens: boolean;
  /** Default click tracking setting */
  trackClicks: boolean;
  /** Whether to reject bad recipients */
  rejectBadRecipients: boolean;
  /** Whether to reject mistyped recipients */
  rejectMistypedRecipients: boolean;
  /** Default message metadata retention in days */
  messageMetadataRetention: number;
  /** Default message data retention in days */
  messageDataRetention: number;
  /** Account owner user ID */
  ownerId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const accountProperties: s.Shape<Account> = {
  object: s.defaulted(s.literal("account"), "account"),
  id: s.string(),
  parentAccountId: s.nullable(s.string()),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  name: s.string(),
  website: s.string(),
  about: s.string(),
  trackOpens: s.boolean(),
  trackClicks: s.boolean(),
  rejectBadRecipients: s.boolean(),
  rejectMistypedRecipients: s.boolean(),
  messageMetadataRetention: s.int(),
  messageDataRetention: s.int(),
  ownerId: s.string(),
  _keysMap: {
    parentAccountId: "parent_account_id",
    createdAt: "created_at",
    updatedAt: "updated_at",
    trackOpens: "track_opens",
    trackClicks: "track_clicks",
    rejectBadRecipients: "reject_bad_recipients",
    rejectMistypedRecipients: "reject_mistyped_recipients",
    messageMetadataRetention: "message_metadata_retention",
    messageDataRetention: "message_data_retention",
    ownerId: "owner_id",
  },
};

export const accountInternalSchema: Schema<Account> = s.object<Account>(accountProperties, {
  additionalProperties: s.json(),
});

export const accountSchema: Schema<Account> = s.lazySchema(() =>
  s.object<Account>(
    {
      ...accountProperties,
      website: s.string().check(s.maxLength(255)),
    },
    { additionalProperties: s.json() },
  ),
);
