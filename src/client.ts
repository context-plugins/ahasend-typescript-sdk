import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Accounts } from "./resources/accounts.js";
import { ApiKeys } from "./resources/api-keys.js";
import { CampaignTemplates } from "./resources/campaign-templates.js";
import { Campaigns } from "./resources/campaigns.js";
import { Contacts } from "./resources/contacts.js";
import { Domains } from "./resources/domains.js";
import { EmailApi } from "./resources/email-api.js";
import { Lists } from "./resources/lists.js";
import { Messages } from "./resources/messages.js";
import { Routes } from "./resources/routes.js";
import { SmtpCredentials } from "./resources/smtp-credentials.js";
import { Statistics } from "./resources/statistics.js";
import { Subaccounts } from "./resources/subaccounts.js";
import { Suppressions } from "./resources/suppressions.js";
import { Templates } from "./resources/templates.js";
import { Utility } from "./resources/utility.js";
import { Webhooks } from "./resources/webhooks.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * The AhaSend API v2 allows you to send transactional emails, manage domains, webhooks, routes, API
 * keys, and view statistics. ## Authentication All API requests must be authenticated using a
 * Bearer token in the Authorization header:
 * ```
 * Authorization: Bearer aha-sk-64-CHARACTER-RANDOM-STRING
 * ```
 *
 * ## Scopes
 * API keys have specific scopes that control access to different resources and actions:
 *
 * ### Message Scopes
 * - `messages:send:all` - Send messages from any domain in the account
 * - `messages:send:{domain}` - Send messages from a specific domain
 * - `messages:cancel:all` - Cancel messages from any domain
 * - `messages:cancel:{domain}` - Cancel messages from a specific domain
 * - `messages:read:all` - Read messages from any domain
 * - `messages:read:{domain}` - Read messages from a specific domain
 *
 * ### Domain Scopes
 * - `domains:read` - Read all domains
 * - `domains:write` - Create and update domains
 * - `domains:delete:all` - Delete any domain
 * - `domains:delete:{domain}` - Delete a specific domain
 *
 * ### Account Scopes
 * - `accounts:read` - Read account information
 * - `accounts:write` - Update account settings
 * - `accounts:billing` - Access billing information
 * - `accounts:members:read` - Read account members
 * - `accounts:members:add` - Add account members
 * - `accounts:members:update` - Update account members
 * - `accounts:members:remove` - Remove account members
 *
 * ### Webhook Scopes
 * - `webhooks:read:all` - Read all webhooks
 * - `webhooks:read:{domain}` - Read webhooks for a specific domain
 * - `webhooks:write:all` - Create and update webhooks
 * - `webhooks:write:{domain}` - Create and update webhooks for a specific domain
 * - `webhooks:delete:all` - Delete any webhook
 * - `webhooks:delete:{domain}` - Delete webhooks for a specific domain
 *
 * ### Route Scopes
 * - `routes:read:all` - Read all routes
 * - `routes:read:{domain}` - Read routes for a specific domain
 * - `routes:write:all` - Create and update routes
 * - `routes:write:{domain}` - Create and update routes for a specific domain
 * - `routes:delete:all` - Delete any route
 * - `routes:delete:{domain}` - Delete routes for a specific domain
 *
 * ### Suppression Scopes
 * - `suppressions:read` - Read suppressions
 * - `suppressions:write` - Create suppressions
 * - `suppressions:delete` - Delete suppressions
 * - `suppressions:wipe` - Delete the account's suppressions except protected ones (dangerous)
 *
 * ### Template Scopes
 * - `templates:read` - Read transactional templates, their drafts and their published versions, and
 *   campaign templates
 * - `templates:write` - Create and update transactional templates, and publish, discard and restore
 *   their drafts; create and update campaign templates
 * - `templates:delete` - Delete transactional templates and campaign templates
 *
 * ### Campaign Scopes
 * - `campaigns:read` - Read campaigns, their stats and their recipients
 * - `campaigns:write` - Create, update and duplicate campaigns
 * - `campaigns:delete` - Delete draft campaigns
 * - `campaigns:send` - Send, unschedule and test-send campaigns
 *
 * ### Contact Scopes
 * - `contacts:read` - Read contacts
 * - `contacts:write` - Create and update contacts
 * - `contacts:delete` - Delete contacts
 *
 * ### Contact lifecycle and attributes
 * Contacts are account-global. A contact created through this API joins no list on its own;
 * campaigns target lists, so add it to one with the Lists endpoints before a campaign can reach it.
 * Contact subscription state and suppression records are independent: creating, updating,
 * unsubscribing, resubscribing, or deleting a contact never creates, changes, or removes complaint,
 * permanent, or protected suppressions. Prefer unsubscribe over delete when the goal is only to
 * stop marketing mail, because unsubscribe is reversible and preserves contact history. Writable
 * attribute keys and types come from the account's contact-attribute definitions managed in the
 * dashboard; this API does not expose property definition CRUD.
 */
export class AhasendClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #accounts?: Accounts;
  #apiKeys?: ApiKeys;
  #campaignTemplates?: CampaignTemplates;
  #campaigns?: Campaigns;
  #contacts?: Contacts;
  #domains?: Domains;
  #emailApi?: EmailApi;
  #lists?: Lists;
  #messages?: Messages;
  #routes?: Routes;
  #smtpCredentials?: SmtpCredentials;
  #statistics?: Statistics;
  #subaccounts?: Subaccounts;
  #suppressions?: Suppressions;
  #templates?: Templates;
  #utility?: Utility;
  #webhooks?: Webhooks;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AHASEND_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AhasendClient/2.0.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "2.0.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  /**
   * Manage account settings and members
   */
  get accounts(): Accounts {
    return (this.#accounts ??= new Accounts(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Manage API keys for authentication and access control
   */
  get apiKeys(): ApiKeys {
    return (this.#apiKeys ??= new ApiKeys(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Create, change, read and delete the account's campaign templates, the designs a campaign copies
   * when it is made from one
   */
  get campaignTemplates(): CampaignTemplates {
    return (this.#campaignTemplates ??= new CampaignTemplates(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Create, change, read, duplicate, delete, test and send the account's marketing campaigns, and
   * read their stats and recipients
   */
  get campaigns(): Campaigns {
    return (this.#campaigns ??= new Campaigns(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Read, create, update, batch upsert, and delete account-global contacts
   */
  get contacts(): Contacts {
    return (this.#contacts ??= new Contacts(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Manage sending domains
   */
  get domains(): Domains {
    return (this.#domains ??= new Domains(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * APIs for sending emails
   */
  get emailApi(): EmailApi {
    return (this.#emailApi ??= new EmailApi(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Manage contact lists and the contacts on them
   */
  get lists(): Lists {
    return (this.#lists ??= new Lists(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Send and manage transactional messages
   */
  get messages(): Messages {
    return (this.#messages ??= new Messages(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Manage inbound email routing
   */
  get routes(): Routes {
    return (this.#routes ??= new Routes(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Manage SMTP authentication credentials
   */
  get smtpCredentials(): SmtpCredentials {
    return (this.#smtpCredentials ??= new SmtpCredentials(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Access transactional email statistics
   */
  get statistics(): Statistics {
    return (this.#statistics ??= new Statistics(this.#rawClient, this.#servers, this.#auth));
  }

  get subaccounts(): Subaccounts {
    return (this.#subaccounts ??= new Subaccounts(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Manage email suppressions
   */
  get suppressions(): Suppressions {
    return (this.#suppressions ??= new Suppressions(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Create, change, publish and delete the account's transactional templates, and read them with
   * their drafts, their published versions and the variables a send must supply
   */
  get templates(): Templates {
    return (this.#templates ??= new Templates(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Utility endpoints for health checks and diagnostics
   */
  get utility(): Utility {
    return (this.#utility ??= new Utility(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Manage webhook notifications
   */
  get webhooks(): Webhooks {
    return (this.#webhooks ??= new Webhooks(this.#rawClient, this.#servers, this.#auth));
  }
}
