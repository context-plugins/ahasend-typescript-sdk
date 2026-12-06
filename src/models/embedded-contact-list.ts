import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/**
 * The list as a membership carries it: a `contact_list` without `contact_count`, which no
 * membership read pays for.
 */
export type EmbeddedContactList = {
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
};

export const embeddedContactListSchema: Schema<EmbeddedContactList> = s.object<EmbeddedContactList>({
  object: s.defaulted(s.literal("contact_list"), "contact_list"),
  id: s.string(),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  name: s.string(),
  description: s.string(),
  tags: s.array(s.string()),
  _keysMap: {
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
});
