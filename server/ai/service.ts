import {
  AI_PROVIDER_CATALOG,
  AI_PROVIDER_ORDER,
  AiAdapterFn,
  createDefaultAdapters,
  resolveAllowedModel,
} from './providers';
import {
  AiCompletionRequest,
  AiCompletionResult,
  AiCredentialResolver,
  AiProviderCapability,
  AiProviderError,
  AiProviderId,
  ResolvedProviderCredential,
} from './types';

/**
 * Résolution par défaut via les variables d'environnement du serveur.
 * Remplaçable sans modifier les routes ni les adaptateurs par un resolver
 * BYOK chiffré par utilisateur dans un environnement autorisant la saisie de clés.
 */
export class EnvCredentialResolver implements AiCredentialResolver {
  private readonly env: Record<string, string | undefined>;

  constructor(env: Record<string, string | undefined> = process.env) {
    this.env = env;
  }

  async resolveKey(provider: AiProviderId): Promise<ResolvedProviderCredential | null> {
    const varName = AI_PROVIDER_CATALOG[provider].envVarName;
    const raw = this.env[varName]?.trim();
    if (!raw || raw === 'MY_GEMINI_API_KEY') {
      return null;
    }
    return {
      provider,
      apiKey: raw,
      source: 'server_env',
    };
  }

  async listConfiguredProviders(): Promise<AiProviderId[]> {
    const results: AiProviderId[] = [];
    for (const provider of AI_PROVIDER_ORDER) {
      const cred = await this.resolveKey(provider);
      if (cred) {
        results.push(provider);
      }
    }
    return results;
  }
}

export class AiGatewayService {
  private readonly resolver: AiCredentialResolver;
  private readonly adapters: Record<AiProviderId, AiAdapterFn>;

  constructor(
    resolver: AiCredentialResolver = new EnvCredentialResolver(),
    adapters: Record<AiProviderId, AiAdapterFn> = createDefaultAdapters()
  ) {
    this.resolver = resolver;
    this.adapters = adapters;
  }

  async getCapabilities(userId?: string): Promise<{
    anyConfigured: boolean;
    configuredProviders: AiProviderId[];
    providers: AiProviderCapability[];
    architectureMode: 'server_env_with_byok_abstraction';
  }> {
    const configuredProviders = await this.resolver.listConfiguredProviders(userId);
    const configuredSet = new Set(configuredProviders);

    const providers: AiProviderCapability[] = AI_PROVIDER_ORDER.map((id) => {
      const def = AI_PROVIDER_CATALOG[id];
      return {
        id: def.id,
        label: def.label,
        configured: configuredSet.has(id),
        defaultModel: resolveAllowedModel(id),
        models: def.models,
      };
    });

    return {
      anyConfigured: configuredProviders.length > 0,
      configuredProviders,
      providers,
      architectureMode: 'server_env_with_byok_abstraction',
    };
  }

  async completeChat(req: AiCompletionRequest): Promise<AiCompletionResult> {
    if (!req.messages || req.messages.length === 0) {
      throw new AiProviderError(
        'INVALID_REQUEST',
        'Merci d’écrire une question avant d’envoyer.',
        400
      );
    }

    let selectedProvider: AiProviderId | undefined = req.provider;
    let resolved: ResolvedProviderCredential | null = null;

    if (selectedProvider) {
      resolved = await this.resolver.resolveKey(selectedProvider, req.userId);
      if (!resolved) {
        const label = AI_PROVIDER_CATALOG[selectedProvider].label;
        const envVar = AI_PROVIDER_CATALOG[selectedProvider].envVarName;
        throw new AiProviderError(
          'NOT_CONFIGURED',
          `Le fournisseur ${label} n’est pas activé sur ce serveur (variable ${envVar} absente).`,
          503,
          selectedProvider
        );
      }
    } else {
      for (const candidate of AI_PROVIDER_ORDER) {
        const attempt = await this.resolver.resolveKey(candidate, req.userId);
        if (attempt) {
          selectedProvider = candidate;
          resolved = attempt;
          break;
        }
      }
    }

    if (!selectedProvider || !resolved) {
      throw new AiProviderError(
        'NOT_CONFIGURED',
        'Aucun fournisseur IA n’est activé pour le moment (GEMINI_API_KEY, OPENAI_API_KEY ou ANTHROPIC_API_KEY manquante côté serveur). Tu peux consulter les 64 fiches métiers, le guide des formations ou un conseiller CIO en attendant.',
        503
      );
    }

    const model = resolveAllowedModel(selectedProvider, req.model);
    const adapter = this.adapters[selectedProvider];
    return adapter(resolved.apiKey, req, model);
  }
}
