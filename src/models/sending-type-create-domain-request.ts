import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of email that you send from the domain. Omit to create a transactional domain. Null and
 * empty values are refused.
 */
export const SendingTypeCreateDomainRequest = {
  Transactional: "transactional",
  Marketing: "marketing",
} as const;
export type SendingTypeCreateDomainRequest =
  | (typeof SendingTypeCreateDomainRequest)[keyof typeof SendingTypeCreateDomainRequest]
  | (string & {});

export const sendingTypeCreateDomainRequestSchema: EnumSchema<SendingTypeCreateDomainRequest> =
  s.enumOf<SendingTypeCreateDomainRequest>(SendingTypeCreateDomainRequest);
