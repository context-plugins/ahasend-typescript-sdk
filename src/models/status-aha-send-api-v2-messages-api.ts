import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Status of the message */
export const StatusAhaSendApiV2MessagesApi = {
  Queued: "queued",
  Scheduled: "scheduled",
  Error: "error",
} as const;
export type StatusAhaSendApiV2MessagesApi =
  | (typeof StatusAhaSendApiV2MessagesApi)[keyof typeof StatusAhaSendApiV2MessagesApi]
  | (string & {});

export const statusAhaSendApiV2MessagesApiSchema: EnumSchema<StatusAhaSendApiV2MessagesApi> =
  s.enumOf<StatusAhaSendApiV2MessagesApi>(StatusAhaSendApiV2MessagesApi);
