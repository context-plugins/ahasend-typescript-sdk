import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  messageScheduleCreateSingleMessageResponseSchema,
  type MessageScheduleCreateSingleMessageResponse,
} from "./message-schedule-create-single-message-response.js";
import {
  recipientCreateSingleMessageResponseInternalSchema,
  recipientCreateSingleMessageResponseSchema,
  type RecipientCreateSingleMessageResponse,
} from "./recipient-create-single-message-response.js";
import {
  statusAhaSendApiV2MessagesApiSchema,
  type StatusAhaSendApiV2MessagesApi,
} from "./status-aha-send-api-v2-messages-api.js";

export type CreateSingleMessageResponse = {
  /** Object type identifier @default "message" */
  object?: "message";
  /** Message ID (null if the message was not sent) */
  id: string | null;
  recipient: RecipientCreateSingleMessageResponse;
  /** Status of the message */
  status: StatusAhaSendApiV2MessagesApi;
  /** Error message if the message was not sent */
  error: string | null;
  /** Provided if the request contained a schedule */
  schedule?: MessageScheduleCreateSingleMessageResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createSingleMessageResponseProperties: s.Shape<CreateSingleMessageResponse> = {
  object: s.defaulted(s.literal("message"), "message"),
  id: s.nullable(s.string()),
  recipient: recipientCreateSingleMessageResponseInternalSchema,
  status: statusAhaSendApiV2MessagesApiSchema,
  error: s.nullable(s.string()),
  schedule: s.optional(s.lazy(() => messageScheduleCreateSingleMessageResponseSchema)),
};

export const createSingleMessageResponseInternalSchema: Schema<CreateSingleMessageResponse> =
  s.object<CreateSingleMessageResponse>(createSingleMessageResponseProperties, {
    additionalProperties: s.json(),
  });

export const createSingleMessageResponseSchema: Schema<CreateSingleMessageResponse> = s.lazySchema(() =>
  s.object<CreateSingleMessageResponse>(
    {
      ...createSingleMessageResponseProperties,
      recipient: recipientCreateSingleMessageResponseSchema,
    },
    { additionalProperties: s.json() },
  ),
);
