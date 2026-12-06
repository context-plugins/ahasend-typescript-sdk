import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { suppressionInternalSchema, suppressionSchema, type Suppression } from "./suppression.js";

export type CreateSuppressionResponse = {
  /** Object type identifier @default "list" */
  object?: "list";
  /** Array of suppressions */
  data: Suppression[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createSuppressionResponseProperties: s.Shape<CreateSuppressionResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  data: s.array(s.lazy(() => suppressionInternalSchema)),
};

export const createSuppressionResponseInternalSchema: Schema<CreateSuppressionResponse> =
  s.object<CreateSuppressionResponse>(createSuppressionResponseProperties, {
    additionalProperties: s.json(),
  });

export const createSuppressionResponseSchema: Schema<CreateSuppressionResponse> = s.lazySchema(() =>
  s.object<CreateSuppressionResponse>(
    {
      ...createSuppressionResponseProperties,
      data: s.array(s.lazy(() => suppressionSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
