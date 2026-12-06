import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** A static, private, single opt-in container of contacts, and the unit a campaign targets. */
export type ContactList = {
  /** Object type identifier @default "contact_list" */
  object?: "contact_list";
  /** Unique identifier for the list */
  id: string;
  /** When the list was created */
  createdAt: Date;
  /** When the list was last updated */
  updatedAt: Date;
  /** List name; names are not unique within an account */
  name: string;
  /** Free-text description; empty when none was given */
  description: string;
  /** Always present; an empty array when the list carries no tags */
  tags: string[];
  /**
   * The list's subscribers: the members a campaign to this list would reach. A member counts when
   * its membership is `confirmed` and the contact is enabled, not unsubscribed from everything, and
   * not found invalid by validation. It is the same number the dashboard shows.
   */
  contactCount: number;
};

const contactListProperties: s.Shape<ContactList> = {
  object: s.defaulted(s.literal("contact_list"), "contact_list"),
  id: s.string(),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  name: s.string(),
  description: s.string(),
  tags: s.array(s.string()),
  contactCount: s.int(),
  _keysMap: {
    createdAt: "created_at",
    updatedAt: "updated_at",
    contactCount: "contact_count",
  },
};

export const contactListInternalSchema: Schema<ContactList> = s.object<ContactList>(contactListProperties);

export const contactListSchema: Schema<ContactList> = s.lazySchema(() =>
  s.object<ContactList>({
    ...contactListProperties,
    contactCount: s.int().check(s.gte(0)),
  }),
);
