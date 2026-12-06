import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  templateAddressInputInternalSchema,
  templateAddressInputSchema,
  type TemplateAddressInput,
} from "./template-address-input.js";
import {
  templateContentInputUpdateCampaignRequestInternalSchema,
  templateContentInputUpdateCampaignRequestSchema,
  type TemplateContentInputUpdateCampaignRequest,
} from "./template-content-input-update-campaign-request.js";

/**
 * Changes to a draft campaign. A field left out is neither changed nor checked. The design's editor
 * never changes.
 */
export type UpdateCampaignRequest = {
  /** Campaign name. Spaces around it are dropped. */
  name?: string;
  /** The subject line, cleaned as on create. Null clears it. */
  subject?: string | null;
  /** The preview text, cleaned as on create. Null clears it. */
  preheader?: string | null;
  /** The sender, as on create. Null clears the sender; `reply_to` stays as it is. */
  from?: TemplateAddressInput | null;
  /** The reply-to address, as on create. Null clears it. */
  replyTo?: string | null;
  /** The lists to send to, which replace the campaign's lists, as on create. */
  listIds?: string[];
  /**
   * The content of the design, by the rules of `TemplateContentInput`, in the design's editor. For
   * a `simple` design, send only `text`. A campaign with no design yet needs `mjml` or `html`,
   * which sets its editor.
   */
  content?: TemplateContentInputUpdateCampaignRequest;
};

const updateCampaignRequestProperties: s.Shape<UpdateCampaignRequest> = {
  name: s.optional(s.string()),
  subject: s.optionalNullable(s.string()),
  preheader: s.optionalNullable(s.string()),
  from: s.optionalNullable(s.lazy(() => templateAddressInputInternalSchema)),
  replyTo: s.optionalNullable(s.string()),
  listIds: s.optional(s.array(s.string())),
  content: s.optional(s.lazy(() => templateContentInputUpdateCampaignRequestInternalSchema)),
  _keysMap: {
    replyTo: "reply_to",
    listIds: "list_ids",
  },
};

export const updateCampaignRequestInternalSchema: Schema<UpdateCampaignRequest> =
  s.object<UpdateCampaignRequest>(updateCampaignRequestProperties);

export const updateCampaignRequestSchema: Schema<UpdateCampaignRequest> = s.lazySchema(() =>
  s.object<UpdateCampaignRequest>({
    ...updateCampaignRequestProperties,
    name: s.optional(s.string().check(s.minLength(1), s.maxLength(255))),
    from: s.optionalNullable(s.lazy(() => templateAddressInputSchema)),
    replyTo: s.optionalNullable(s.string().check(s.email())),
    listIds: s.optional(s.array(s.string()).check(s.minLength(1), s.maxLength(50))),
    content: s.optional(s.lazy(() => templateContentInputUpdateCampaignRequestSchema)),
  }),
);
