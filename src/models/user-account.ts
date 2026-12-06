import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { roleSchema, type Role } from "./role.js";

export type UserAccount = {
  /** When the relationship was created */
  createdAt: Date;
  /** When the relationship was last updated */
  updatedAt: Date;
  /** User ID */
  userId: string;
  /** Account ID */
  accountId: string;
  /** User role in the account */
  role: Role;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userAccountSchema: Schema<UserAccount> = s.object<UserAccount>(
  {
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    userId: s.string(),
    accountId: s.string(),
    role: roleSchema,
    _keysMap: {
      createdAt: "created_at",
      updatedAt: "updated_at",
      userId: "user_id",
      accountId: "account_id",
    },
  },
  { additionalProperties: s.json() },
);
