import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of email that you send from the domain. The sending type affects your deliverability.
 * Marketing email from a transactional domain can get your account paused.
 */
export const SendingTypeDomain = {
  Transactional: "transactional",
  Marketing: "marketing",
} as const;
export type SendingTypeDomain = (typeof SendingTypeDomain)[keyof typeof SendingTypeDomain] | (string & {});

export const sendingTypeDomainSchema: EnumSchema<SendingTypeDomain> =
  s.enumOf<SendingTypeDomain>(SendingTypeDomain);
