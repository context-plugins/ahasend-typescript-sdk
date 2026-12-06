import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userAccountSchema, type UserAccount } from "./user-account.js";

export type AccountMembersResponse = {
  /** Object type identifier @default "list" */
  object?: "list";
  /** Array of account members */
  data: UserAccount[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountMembersResponseSchema: Schema<AccountMembersResponse> = s.object<AccountMembersResponse>(
  {
    object: s.defaulted(s.literal("list"), "list"),
    data: s.array(s.lazy(() => userAccountSchema)),
  },
  { additionalProperties: s.json() },
);
