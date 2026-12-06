import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateSubAccountRequest = {
  /**
   * Human-readable name for the sub account; leading and trailing whitespace is trimmed and the
   * result must not be blank
   */
  name: string;
  /**
   * Account website. A domain such as `acme.com`, or an http(s) URL such as `https://acme.com`,
   * which is reduced to its host before it is stored
   */
  website: string;
  /** Optional monthly cap; 0 means no cap @default 0 */
  monthlyCredit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createSubAccountRequestProperties: s.Shape<CreateSubAccountRequest> = {
  name: s.string(),
  website: s.string(),
  monthlyCredit: s.defaulted(s.int(), 0),
  _keysMap: {
    monthlyCredit: "monthly_credit",
  },
};

export const createSubAccountRequestInternalSchema: Schema<CreateSubAccountRequest> =
  s.object<CreateSubAccountRequest>(createSubAccountRequestProperties, { additionalProperties: s.json() });

export const createSubAccountRequestSchema: Schema<CreateSubAccountRequest> = s.lazySchema(() =>
  s.object<CreateSubAccountRequest>(
    {
      ...createSubAccountRequestProperties,
      name: s.string().check(s.minLength(1), s.maxLength(255)),
      website: s.string().check(s.maxLength(255)),
      monthlyCredit: s.defaulted(s.int().check(s.gte(0), s.lte(1000000000)), 0),
    },
    { additionalProperties: s.json() },
  ),
);
