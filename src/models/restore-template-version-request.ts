import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Optional. An empty body restores without publishing. */
export type RestoreTemplateVersionRequest = {
  /** Publish the draft once the version is restored into it. @default false */
  publish?: boolean;
};

export const restoreTemplateVersionRequestSchema: Schema<RestoreTemplateVersionRequest> =
  s.object<RestoreTemplateVersionRequest>({
    publish: s.defaulted(s.boolean(), false),
  });
