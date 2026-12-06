import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { roleAddMemberRequestSchema, type RoleAddMemberRequest } from "./role-add-member-request.js";

export type AddMemberRequest = {
  /** Email address of the user to add */
  email: string;
  /** Display name for the user */
  name?: string;
  /** Role to assign to the user */
  role: RoleAddMemberRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const addMemberRequestProperties: s.Shape<AddMemberRequest> = {
  email: s.string(),
  name: s.optional(s.string()),
  role: roleAddMemberRequestSchema,
};

export const addMemberRequestInternalSchema: Schema<AddMemberRequest> = s.object<AddMemberRequest>(
  addMemberRequestProperties,
  { additionalProperties: s.json() },
);

export const addMemberRequestSchema: Schema<AddMemberRequest> = s.lazySchema(() =>
  s.object<AddMemberRequest>(
    {
      ...addMemberRequestProperties,
      email: s.string().check(s.email()),
    },
    { additionalProperties: s.json() },
  ),
);
