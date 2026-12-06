import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of email that you send from the domain. Omit to leave the current value unchanged. Null
 * and empty values are refused. A change applies to new messages in a maximum of five minutes.
 */
export const SendingType = {
  Transactional: "transactional",
  Marketing: "marketing",
} as const;
export type SendingType = (typeof SendingType)[keyof typeof SendingType] | (string & {});

export const sendingTypeSchema: EnumSchema<SendingType> = s.enumOf<SendingType>(SendingType);
