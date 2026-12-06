import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  createSingleMessageResponseInternalSchema,
  createSingleMessageResponseSchema,
  type CreateSingleMessageResponse,
} from "./create-single-message-response.js";

export type CreateMessageResponse = {
  /** Object type identifier @default "list" */
  object?: "list";
  /** List of messages and their statuses */
  data: CreateSingleMessageResponse[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createMessageResponseProperties: s.Shape<CreateMessageResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  data: s.array(s.lazy(() => createSingleMessageResponseInternalSchema)),
};

export const createMessageResponseInternalSchema: Schema<CreateMessageResponse> =
  s.object<CreateMessageResponse>(createMessageResponseProperties, { additionalProperties: s.json() });

export const createMessageResponseSchema: Schema<CreateMessageResponse> = s.lazySchema(() =>
  s.object<CreateMessageResponse>(
    {
      ...createMessageResponseProperties,
      data: s.array(s.lazy(() => createSingleMessageResponseSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
