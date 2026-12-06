import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** `user` for a version published in the dashboard, `api_key` for one published through the API */
export const Type = {
  User: "user",
  ApiKey: "api_key",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
