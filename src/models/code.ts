import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * - `sender_missing`: the campaign has no complete sender, or its domain was deleted.
 * - `lists_missing`: the campaign has no list that still exists.
 * - `subject_missing`: the campaign has no subject.
 * - `preheader_missing`: the campaign has no preview text.
 * - `design_missing`: the campaign has no design, or its design has no HTML.
 * - `text_broken`: the subject, the preview text or the design holds template syntax that cannot be
 *   rendered, so every message would fail.
 * - `text_unchecked`: the subject, the preview text and the design could not be checked right now.
 *   Nothing is wrong with them that is known; try again in a moment. Under load it can come and go
 *   between reads.
 * - `unsubscribe_link_missing`: the HTML does not use `{{ unsubscribe_url }}`, with or without
 *   filters.
 */
export const Code = {
  SenderMissing: "sender_missing",
  ListsMissing: "lists_missing",
  SubjectMissing: "subject_missing",
  PreheaderMissing: "preheader_missing",
  DesignMissing: "design_missing",
  TextBroken: "text_broken",
  TextUnchecked: "text_unchecked",
  UnsubscribeLinkMissing: "unsubscribe_link_missing",
} as const;
export type Code = (typeof Code)[keyof typeof Code] | (string & {});

export const codeSchema: EnumSchema<Code> = s.enumOf<Code>(Code);
