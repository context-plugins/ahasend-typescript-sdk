import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SendingTypeGetDomains = {
  Transactional: "transactional",
  Marketing: "marketing",
} as const;
export type SendingTypeGetDomains =
  | (typeof SendingTypeGetDomains)[keyof typeof SendingTypeGetDomains]
  | (string & {});

export const sendingTypeGetDomainsSchema: EnumSchema<SendingTypeGetDomains> =
  s.enumOf<SendingTypeGetDomains>(SendingTypeGetDomains);
