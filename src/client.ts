import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Alias } from "./resources/alias.js";
import { CryptographicOperations } from "./resources/cryptographic-operations.js";
import { CustomKeyStore } from "./resources/custom-key-store.js";
import { Grant } from "./resources/grant.js";
import { KeyPolicy } from "./resources/key-policy.js";
import { KeyRotation } from "./resources/key-rotation.js";
import { Keys } from "./resources/keys.js";
import { Operations } from "./resources/operations.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS Key Management Service. 3 operation(s).
 */
export class AmazonKmsClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #alias?: Alias;
  #cryptographicOperations?: CryptographicOperations;
  #customKeyStore?: CustomKeyStore;
  #grant?: Grant;
  #keyPolicy?: KeyPolicy;
  #keyRotation?: KeyRotation;
  #keys?: Keys;
  #operations?: Operations;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_KMS_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonKmsClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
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

  get alias(): Alias {
    return (this.#alias ??= new Alias(this.#rawClient, this.#servers, this.#auth));
  }

  get cryptographicOperations(): CryptographicOperations {
    return (this.#cryptographicOperations ??= new CryptographicOperations(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get customKeyStore(): CustomKeyStore {
    return (this.#customKeyStore ??= new CustomKeyStore(this.#rawClient, this.#servers, this.#auth));
  }

  get grant(): Grant {
    return (this.#grant ??= new Grant(this.#rawClient, this.#servers, this.#auth));
  }

  get keyPolicy(): KeyPolicy {
    return (this.#keyPolicy ??= new KeyPolicy(this.#rawClient, this.#servers, this.#auth));
  }

  get keyRotation(): KeyRotation {
    return (this.#keyRotation ??= new KeyRotation(this.#rawClient, this.#servers, this.#auth));
  }

  get keys(): Keys {
    return (this.#keys ??= new Keys(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }
}
