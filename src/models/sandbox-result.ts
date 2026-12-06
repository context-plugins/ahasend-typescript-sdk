import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The result of the sandbox send */
export const SandboxResult = {
  Deliver: "deliver",
  Bounce: "bounce",
  Defer: "defer",
  Fail: "fail",
  Suppress: "suppress",
} as const;
export type SandboxResult = (typeof SandboxResult)[keyof typeof SandboxResult] | (string & {});

export const sandboxResultSchema: EnumSchema<SandboxResult> = s.enumOf<SandboxResult>(SandboxResult);
