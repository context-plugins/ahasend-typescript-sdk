import type { ClientOptions } from "./client-options.js";
import type { AuthScheme } from "./core/api-request.js";
import { apiKeyHeaderAuth, bearerAuth } from "./core/auth/schemes.js";
import { environmentVariable } from "./core/runtime-environment.js";

export type AuthSchemes = {
  readonly bearerAuth: AuthScheme;
  readonly apiKey: AuthScheme;
};

export function buildAuthSchemes(options: ClientOptions): AuthSchemes {
  return {
    bearerAuth: bearerAuth("bearerAuth", options.bearerAuth ?? environmentVariable("AHASEND_BEARER_AUTH")),
    apiKey: apiKeyHeaderAuth("apiKey", {
      name: "X-Api-Key",
      secret: options.apiKey ?? environmentVariable("AHASEND_API_KEY"),
    }),
  };
}
