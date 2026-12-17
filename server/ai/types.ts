export type AiProviderId = 'gemini' | 'openai' | 'anthropic';

export type AiTaskKind =
  | 'coach'
  | 'career_guidance'
  | 'career_compare'
  | 'training_advice'
  | 'cv_review'
  | 'cover_letter'
  | 'interview_prep'
  | 'action_plan';

export interface AiModelOption {
  id: string;
  label: string;
  isDefault?: boolean;
}

export interface AiProviderDefinition {
  id: AiProviderId;
  label: string;
  envVarName: string;
  models: AiModelOption[];
}

export interface AiMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface AiCompletionRequest {
  messages: AiMessage[];
  systemInstruction: string;
  provider?: AiProviderId;
  model?: string;
  /** Identifiant utilisateur futur pour une résolution BYOK par compte */
  userId?: string;
  maxOutputTokens?: number;
}

export interface AiCompletionResult {
  reply: string;
  provider: AiProviderId;
  model: string;
}

export interface ResolvedProviderCredential {
  provider: AiProviderId;
  apiKey: string;
  source: 'server_env' | 'byok_vault';
}

/**
 * Interface d'abstraction pour la résolution des clés API.
 * En environnement actuel, les clés proviennent uniquement des variables
 * d'environnement serveur (EnvCredentialResolver).
 * Lors d'une future migration BYOK hors environnement contraint, il suffit
 * d'injecter un resolver chiffré par utilisateur implémentant cette interface.
 */
export interface AiCredentialResolver {
  resolveKey(
    provider: AiProviderId,
    userId?: string
  ): Promise<ResolvedProviderCredential | null>;
  listConfiguredProviders(userId?: string): Promise<AiProviderId[]>;
}

export type AiErrorCode =
  | 'NOT_CONFIGURED'
  | 'INVALID_KEY'
  | 'RATE_LIMITED'
  | 'PROVIDER_UNAVAILABLE'
  | 'INVALID_REQUEST'
  | 'INVALID_RESPONSE';

export class AiProviderError extends Error {
  readonly code: AiErrorCode;
  readonly httpStatus: number;
  readonly provider?: AiProviderId;

  constructor(
    code: AiErrorCode,
    message: string,
    httpStatus: number,
    provider?: AiProviderId
  ) {
    super(message);
    this.name = 'AiProviderError';
    this.code = code;
    this.httpStatus = httpStatus;
    this.provider = provider;
  }
}

export interface AiProviderCapability {
  id: AiProviderId;
  label: string;
  configured: boolean;
  defaultModel: string;
  models: AiModelOption[];
}
