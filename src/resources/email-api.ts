import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { accessDeniedResponseSchema, type AccessDeniedResponse } from "../models/access-denied-response.js";
import { badRequestResponseSchema, type BadRequestResponse } from "../models/bad-request-response.js";
import { emailSchema, type Email } from "../models/email.js";
import { successfulResponseSchema, type SuccessfulResponse } from "../models/successful-response.js";
import type { Servers } from "../servers.js";

/**
 * APIs for sending emails
 */
export class EmailApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * AhaSend Send Emails
   *
   * @remarks
   * You can send emails to up to 100 recipients using this API at the same time.
   *
   * @returns Request was accepted. This doesn't necessarily mean immediate delivery or even
   * queueing of the emails for delivery. It just means that the request was well-formed and
   * accepted, but you need to check the response for success_count and fail_count to make sure
   * about the status of your request.
   *
   * @throws {@link EmailApi.SendEmailError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  sendEmail(
    request: EmailApi.SendEmailRequest,
    options?: RequestOptions,
  ): ApiPromise<SuccessfulResponse, EmailApi.SendEmailError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAhaSendEmailApi("/email/send"),
        auth: this.#auth.apiKey,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: emailSchema },
      },
      {
        success: { kind: "json", schema: successfulResponseSchema },
        errorFactory: EmailApi.SendEmailError,
      },
      options,
    );
  }
}

export namespace EmailApi {
  export type SendEmailRequest = {
    /** Email object. */
    body: Email;
  };

  export class SendEmailError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestResponse", BadRequestResponse>
      | Declared<"accessDeniedResponse", AccessDeniedResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<SendEmailError> = [
      { on: 400, kind: "badRequestResponse", decode: { kind: "json", schema: badRequestResponseSchema } },
      { on: 403, kind: "accessDeniedResponse", decode: { kind: "json", schema: accessDeniedResponseSchema } },
    ];
  }
}
