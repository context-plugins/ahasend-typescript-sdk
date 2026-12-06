import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  contactListContactInternalSchema,
  contactListContactSchema,
  type ContactListContact,
} from "./contact-list-contact.js";
import {
  embeddedContactListListContactSchema,
  type EmbeddedContactListListContact,
} from "./embedded-contact-list-list-contact.js";
import { subscriptionStatusSchema, type SubscriptionStatus } from "./subscription-status.js";

/** The membership, present on `added` and on `already_member`, where it is the row as it stands. */
export type ListContactBatchListContactResult = {
  /** Object type identifier @default "list_contact" */
  object?: "list_contact";
  /** The list this membership is on */
  listId: string;
  /** The contact this membership belongs to */
  contactId: string;
  /** The contact's normalized email address */
  email: string;
  /**
   * Per-list consent, independent of the contact's account-wide `unsubscribed` flag. `complained`
   * is the mailbox provider's verdict and is never writable.
   */
  subscriptionStatus: SubscriptionStatus;
  /**
   * When consent was given. Set when the membership becomes `confirmed` and left alone afterwards,
   * so it records when consent was given rather than when it was last re-asserted.
   */
  subscribedAt: Date | null;
  /**
   * When the membership became `unsubscribed`, or when the complaint landed for a `complained`
   * membership. Cleared when the membership becomes `confirmed` again.
   */
  unsubscribedAt: Date | null;
  /** When the membership was created */
  createdAt: Date;
  /** When the membership was last updated */
  updatedAt: Date;
  /**
   * The whole contact. Present only on `GET /v2/accounts/{account_id}/lists/{list_id}/contacts`
   * with `include_contacts=true`.
   */
  contact?: ContactListContact;
  /**
   * The list this membership is on. Present only on `GET
   * /v2/accounts/{account_id}/contacts/{id_or_email}/lists`.
   */
  list?: EmbeddedContactListListContact;
};

const listContactBatchListContactResultProperties: s.Shape<ListContactBatchListContactResult> = {
  object: s.defaulted(s.literal("list_contact"), "list_contact"),
  listId: s.string(),
  contactId: s.string(),
  email: s.string(),
  subscriptionStatus: subscriptionStatusSchema,
  subscribedAt: s.nullable(s.dateTime()),
  unsubscribedAt: s.nullable(s.dateTime()),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  contact: s.optional(s.lazy(() => contactListContactInternalSchema)),
  list: s.optional(s.lazy(() => embeddedContactListListContactSchema)),
  _keysMap: {
    listId: "list_id",
    contactId: "contact_id",
    subscriptionStatus: "subscription_status",
    subscribedAt: "subscribed_at",
    unsubscribedAt: "unsubscribed_at",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
};

export const listContactBatchListContactResultInternalSchema: Schema<ListContactBatchListContactResult> =
  s.object<ListContactBatchListContactResult>(listContactBatchListContactResultProperties);

export const listContactBatchListContactResultSchema: Schema<ListContactBatchListContactResult> =
  s.lazySchema(() =>
    s.object<ListContactBatchListContactResult>({
      ...listContactBatchListContactResultProperties,
      email: s.string().check(s.email()),
      contact: s.optional(s.lazy(() => contactListContactSchema)),
    }),
  );
