import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  templateAddressInputInternalSchema,
  templateAddressInputSchema,
  type TemplateAddressInput,
} from "./template-address-input.js";
import {
  templateContentInputCreateCampaignRequestInternalSchema,
  templateContentInputCreateCampaignRequestSchema,
  type TemplateContentInputCreateCampaignRequest,
} from "./template-content-input-create-campaign-request.js";
import {
  templateEditorCreateCampaignRequestSchema,
  type TemplateEditorCreateCampaignRequest,
} from "./template-editor-create-campaign-request.js";

/**
 * A new draft campaign. Every field but `name` can be set later with Update Campaign. The design
 * comes from at most one source: an `editor`, `content`, both, or a `template_id`. With none of
 * them the campaign has no design yet.
 */
export type CreateCampaignRequest = {
  /** Campaign name. Spaces around it are dropped. */
  name: string;
  /**
   * The subject line. Line breaks become spaces and spaces around it are dropped; an empty subject
   * is no subject.
   */
  subject?: string | null;
  /** The preview text, cleaned as `subject` is. */
  preheader?: string | null;
  /**
   * The sender. `email` must be on a domain of this account with valid DNS. A paused domain is
   * accepted here and refused when the campaign is sent.
   */
  from?: TemplateAddressInput | null;
  /** The reply-to address, an address only, without a display name. */
  replyTo?: string | null;
  /**
   * The lists to send to, in order. A list named twice counts once. Each must be a list of this
   * account.
   */
  listIds?: string[];
  /**
   * The editor of the design. Without `content` the campaign gets an empty design of this editor,
   * which the dashboard's editor opens. With `content`, it is required when the content holds
   * neither `mjml` nor `html`, and must agree with it otherwise. Not accepted with `template_id`,
   * whose editor the design keeps.
   */
  editor?: TemplateEditorCreateCampaignRequest;
  /**
   * The content of the design, by the rules of `TemplateContentInput`. A campaign has no draft, so
   * where those rules name the draft, they mean the campaign's design. Not accepted with
   * `template_id`.
   */
  content?: TemplateContentInputCreateCampaignRequest;
  /**
   * A campaign template whose design the campaign copies. The copy is the campaign's own; later
   * changes to the template do not reach it. A campaign template with no HTML is refused.
   */
  templateId?: string;
};

const createCampaignRequestProperties: s.Shape<CreateCampaignRequest> = {
  name: s.string(),
  subject: s.optionalNullable(s.string()),
  preheader: s.optionalNullable(s.string()),
  from: s.optionalNullable(s.lazy(() => templateAddressInputInternalSchema)),
  replyTo: s.optionalNullable(s.string()),
  listIds: s.optional(s.array(s.string())),
  editor: s.optional(s.lazy(() => templateEditorCreateCampaignRequestSchema)),
  content: s.optional(s.lazy(() => templateContentInputCreateCampaignRequestInternalSchema)),
  templateId: s.optional(s.string()),
  _keysMap: {
    replyTo: "reply_to",
    listIds: "list_ids",
    templateId: "template_id",
  },
};

export const createCampaignRequestInternalSchema: Schema<CreateCampaignRequest> =
  s.object<CreateCampaignRequest>(createCampaignRequestProperties);

export const createCampaignRequestSchema: Schema<CreateCampaignRequest> = s.lazySchema(() =>
  s.object<CreateCampaignRequest>({
    ...createCampaignRequestProperties,
    name: s.string().check(s.minLength(1), s.maxLength(255)),
    from: s.optionalNullable(s.lazy(() => templateAddressInputSchema)),
    replyTo: s.optionalNullable(s.string().check(s.email())),
    listIds: s.optional(s.array(s.string()).check(s.minLength(1), s.maxLength(50))),
    content: s.optional(s.lazy(() => templateContentInputCreateCampaignRequestSchema)),
  }),
);
