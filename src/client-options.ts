import type { SecretProvider } from "./core/auth/credentials.js";
import type { CoreClientOptions } from "./core/client-options.js";

export type ClientOptions = SdkClientOptions & CoreClientOptions;

type SdkClientOptions = ServerOptions & {
  /**
   * API key for authentication. Non-empty Security Requirement values are AhaSend API-key roles.
   * Roles listed within one requirement object are jointly required; separate requirement objects
   * are alternatives.
   *
   * @remarks
   * Unset, it is read from `AHASEND_BEARER_AUTH`.
   */
  readonly bearerAuth?: SecretProvider | undefined;
  /** Unset, it is read from `AHASEND_API_KEY`. */
  readonly apiKey?: SecretProvider | undefined;
};

type ServerOptions = {
  readonly serverOptions?: {
    /** Production server */
    default?: {
      baseUrl?: string;
    };
    /** Production server */
    defaultAhaSendEmailApi?: {
      baseUrl?: string;
    };
  };
};
