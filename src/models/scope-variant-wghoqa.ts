import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Credential scope */
export const ScopeVariantWghoqa = {
  Global: "global",
  Scoped: "scoped",
} as const;
export type ScopeVariantWghoqa = (typeof ScopeVariantWghoqa)[keyof typeof ScopeVariantWghoqa] | (string & {});

export const scopeVariantWghoqaSchema: EnumSchema<ScopeVariantWghoqa> =
  s.enumOf<ScopeVariantWghoqa>(ScopeVariantWghoqa);
