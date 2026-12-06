import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Suppression = {
  /** Object type identifier @default "suppression" */
  object?: "suppression";
  /** Unique identifier for the suppression */
  id: string;
  /** When the suppression was created */
  createdAt: Date;
  /** Suppressed email address */
  email: string;
  /** Domain for which the email is suppressed */
  domain: string;
  /** Reason for suppression */
  reason: string;
  /**
   * Whether a bulk wipe must keep this suppression. Read-only. True when AhaSend recorded the
   * recipient's own decision -- they unsubscribed, or they reported a message as spam. It is not
   * derived from the `reason` you send: suppressions you create yourself are never protected,
   * whatever reason they carry, so your own wipe can always clear them. Suppressions predating this
   * field are also protected when they record a complaint under the earlier `FBL Abuse Report`
   * spelling, which nothing writes any more. It says nothing about whether the address can be
   * mailed, which `expires_at` alone answers, and it does not exempt the row from expiring.
   */
  protected: boolean;
  /** When the suppression expires */
  expiresAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const suppressionProperties: s.Shape<Suppression> = {
  object: s.defaulted(s.literal("suppression"), "suppression"),
  id: s.string(),
  createdAt: s.dateTime(),
  email: s.string(),
  domain: s.string(),
  reason: s.string(),
  protected: s.boolean(),
  expiresAt: s.dateTime(),
  _keysMap: {
    createdAt: "created_at",
    expiresAt: "expires_at",
  },
};

export const suppressionInternalSchema: Schema<Suppression> = s.object<Suppression>(suppressionProperties, {
  additionalProperties: s.json(),
});

export const suppressionSchema: Schema<Suppression> = s.lazySchema(() =>
  s.object<Suppression>(
    {
      ...suppressionProperties,
      email: s.string().check(s.email()),
    },
    { additionalProperties: s.json() },
  ),
);
