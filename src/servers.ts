import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  defaultAhaSendEmailApi: (subPath: string) => UrlTemplate;
};

const serverSchemas = {
  default: { baseUrl: s.of(s.defaulted(s.string(), "https://api.ahasend.com")) },
  defaultAhaSendEmailApi: { baseUrl: s.of(s.defaulted(s.string(), "https://api.ahasend.com/v1")) },
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
    defaultAhaSendEmailApi: resolveBaseUrl(defaultAhaSendEmailApiServer(options)),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
    defaultAhaSendEmailApi: (subPath) => ({ baseUrl: base.defaultAhaSendEmailApi, subPath }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  return { baseUrl: serverSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl) };
}

function defaultAhaSendEmailApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAhaSendEmailApi.baseUrl.decode(
      options.serverOptions?.defaultAhaSendEmailApi?.baseUrl,
    ),
  };
}
