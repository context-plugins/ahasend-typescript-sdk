import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/**
 * The copy's name. Without one the copy is named `Copy of` and the source's name, cut to 255
 * characters.
 */
export type DuplicateCampaignRequest = {
  /** Name of the copy. Spaces around it are dropped. */
  name?: string;
};

const duplicateCampaignRequestProperties: s.Shape<DuplicateCampaignRequest> = {
  name: s.optional(s.string()),
};

export const duplicateCampaignRequestInternalSchema: Schema<DuplicateCampaignRequest> =
  s.object<DuplicateCampaignRequest>(duplicateCampaignRequestProperties);

export const duplicateCampaignRequestSchema: Schema<DuplicateCampaignRequest> = s.lazySchema(() =>
  s.object<DuplicateCampaignRequest>({
    ...duplicateCampaignRequestProperties,
    name: s.optional(s.string().check(s.minLength(1), s.maxLength(255))),
  }),
);
