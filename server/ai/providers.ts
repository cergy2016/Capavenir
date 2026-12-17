import { GoogleGenAI } from '@google/genai';
import {
  AiCompletionRequest,
  AiCompletionResult,
  AiProviderDefinition,
  AiProviderError,
  AiProviderId,
} from './types';

export const AI_PROVIDER_CATALOG: Record<AiProviderId, AiProviderDefinition> = {
  gemini: {
    id: 'gemini',
    label: 'Google Gemini',
    envVarName: 'GEMINI_API_KEY',
    models: [
      { id: 'gemini-4-hydrogen', label: 'Gemini 4 Hydrogen (Rapide)', isDefault: true },
      { id: 'gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash Lite' },
    ],
  },
  openai: {
    id: 'openai',
    label: 'OpenAI',
    envVarName: 'OPENAI_API_KEY',
    models: [
      { id: 'gpt-4o-mini', label: 'GPT-4o mini (Équilibré)', isDefault: true },
      { id: 'gpt-4o', label: 'GPT-4o' },
    ],
  },
  anthropic: {
    id: 'anthropic',
    label: 'Anthropic Claude',
    envVarName: 'ANTHROPIC_API_KEY',
    models: [
      { id: 'claude-3-5-haiku-latest', label: 'Claude 3.5 Haiku (Rapide)', isDefault: true },
      { id: 'claude-3-5-sonnet-latest', label: 'Claude 3.5 Sonnet' },
    ],
  },
};

export const AI_PROVIDER_ORDER: AiProviderId[] = ['gemini', 'openai', 'anthropic'];

export function isValidProviderId(value: unknown): value is AiProviderId {
  return value === 'gemini' || value === 'openai' || value === 'anthropic';
}

export function resolveAllowedModel(provider: AiProviderId, requested?: string): string {
  const catalog = AI_PROVIDER_CATALOG[provider];
  if (requested && catalog.models.some((m) => m.id === requested)) {
    return requested;
  }
  return catalog.models.find((m) => m.isDefault)?.id ?? catalog.models[0].id;
}

/**
 * Supprime toute séquence ressemblant à une clé API dans un message d'erreur
 * afin qu'aucun secret ne puisse fuiter vers les logs ou la réponse HTTP.
 */
export function redactPotentialSecrets(text: string): string {
  return text
    .replace(/AIza[0-9A-Za-z\-_]{20,}/g, '[CLE_MASQUEE]')
    .replace(/sk-[a-zA-Z0-9\-_]{16,}/g, '[CLE_MASQUEE]')
    .replace(/Bearer\s+[a-zA-Z0-9\-_.]{16,}/gi, 'Bearer [JETON_MASQUE]');
}

export type AiAdapterFn = (
  apiKey: string,
  req: AiCompletionRequest,
  model: string
) => Promise<AiCompletionResult>;

async function callGeminiAdapter(
  apiKey: string,
  req: AiCompletionRequest,
  model: string
): Promise<AiCompletionResult> {
  const conversationInput = req.messages
    .map((m) => `${m.role === 'user' ? 'Jeune' : 'Coach'} : ${m.content.trim()}`)
    .join('\n\n');

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: { 'User-Agent': 'aistudio-build' },
      },
    });

    const interaction = await ai.interactions.create({
      model,
      input: `${conversationInput}\n\nCoach :`,
      system_instruction: req.systemInstruction,
      store: false,
    });

    const reply = (interaction.output_text ?? '').trim();
    if (!reply) {
      throw new AiProviderError(
        'INVALID_RESPONSE',
        'Google Gemini n’a pas renvoyé de réponse exploitable. Réessaie dans un instant.',
        502,
        'gemini'
      );
    }

    return { reply, provider: 'gemini', model };
  } catch (err) {
    if (err instanceof AiProviderError) throw err;
    const rawMsg = err instanceof Error ? err.message : 'Erreur fournisseur inattendue';
    const safeMsg = redactPotentialSecrets(rawMsg);
    if (/401|403|api[_\s]?key|invalid|unauthorized/i.test(safeMsg)) {
      throw new AiProviderError(
        'INVALID_KEY',
        'La clé Google Gemini configurée côté serveur semble invalide ou expirée.',
        401,
        'gemini'
      );
    }
    if (/429|quota|rate/i.test(safeMsg)) {
      throw new AiProviderError(
        'RATE_LIMITED',
        'Le quota de requêtes Google Gemini a été atteint momentanément. Réessaie plus tard.',
        429,
        'gemini'
      );
    }
    throw new AiProviderError(
      'PROVIDER_UNAVAILABLE',
      `Service Google Gemini momentanément indisponible (${safeMsg}).`,
      502,
      'gemini'
    );
  }
}

async function callOpenAiAdapter(
  apiKey: string,
  req: AiCompletionRequest,
  model: string,
  fetchImpl: typeof fetch = fetch
): Promise<AiCompletionResult> {
  try {
    const response = await fetchImpl('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        max_tokens: req.maxOutputTokens ?? 700,
        messages: [
          { role: 'system', content: req.systemInstruction },
          ...req.messages.map((m) => ({
            role: m.role,
            content: m.content.trim(),
          })),
        ],
      }),
    });

    if (response.status === 401 || response.status === 403) {
      throw new AiProviderError(
        'INVALID_KEY',
        'La clé OpenAI configurée côté serveur semble invalide ou révoquée.',
        401,
        'openai'
      );
    }
    if (response.status === 429) {
      throw new AiProviderError(
        'RATE_LIMITED',
        'La limite d’utilisation OpenAI a été atteinte momentanément.',
        429,
        'openai'
      );
    }
    if (!response.ok) {
      throw new AiProviderError(
        'PROVIDER_UNAVAILABLE',
        `OpenAI est momentanément indisponible (code ${response.status}).`,
        502,
        'openai'
      );
    }

    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const reply = data?.choices?.[0]?.message?.content?.trim() ?? '';
    if (!reply) {
      throw new AiProviderError(
        'INVALID_RESPONSE',
        'OpenAI n’a pas renvoyé de réponse exploitable.',
        502,
        'openai'
      );
    }

    return { reply, provider: 'openai', model };
  } catch (err) {
    if (err instanceof AiProviderError) throw err;
    throw new AiProviderError(
      'PROVIDER_UNAVAILABLE',
      'Impossible de joindre le fournisseur OpenAI pour le moment.',
      502,
      'openai'
    );
  }
}

async function callAnthropicAdapter(
  apiKey: string,
  req: AiCompletionRequest,
  model: string,
  fetchImpl: typeof fetch = fetch
): Promise<AiCompletionResult> {
  try {
    const response = await fetchImpl('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model,
        max_tokens: req.maxOutputTokens ?? 700,
        system: req.systemInstruction,
        messages: req.messages.map((m) => ({
          role: m.role,
          content: m.content.trim(),
        })),
      }),
    });

    if (response.status === 401 || response.status === 403) {
      throw new AiProviderError(
        'INVALID_KEY',
        'La clé Anthropic Claude configurée côté serveur semble invalide ou expirée.',
        401,
        'anthropic'
      );
    }
    if (response.status === 429) {
      throw new AiProviderError(
        'RATE_LIMITED',
        'La limite d’utilisation Anthropic Claude a été atteinte momentanément.',
        429,
        'anthropic'
      );
    }
    if (!response.ok) {
      throw new AiProviderError(
        'PROVIDER_UNAVAILABLE',
        `Anthropic Claude est momentanément indisponible (code ${response.status}).`,
        502,
        'anthropic'
      );
    }

    const data = (await response.json()) as {
      content?: Array<{ type?: string; text?: string }>;
    };
    const reply =
      data?.content
        ?.filter((part) => part.type === 'text' && typeof part.text === 'string')
        .map((part) => part.text)
        .join('\n')
        .trim() ?? '';

    if (!reply) {
      throw new AiProviderError(
        'INVALID_RESPONSE',
        'Anthropic Claude n’a pas renvoyé de réponse exploitable.',
        502,
        'anthropic'
      );
    }

    return { reply, provider: 'anthropic', model };
  } catch (err) {
    if (err instanceof AiProviderError) throw err;
    throw new AiProviderError(
      'PROVIDER_UNAVAILABLE',
      'Impossible de joindre le fournisseur Anthropic Claude pour le moment.',
      502,
      'anthropic'
    );
  }
}

export function createDefaultAdapters(
  fetchImpl: typeof fetch = fetch
): Record<AiProviderId, AiAdapterFn> {
  return {
    gemini: callGeminiAdapter,
    openai: (apiKey, req, model) => callOpenAiAdapter(apiKey, req, model, fetchImpl),
    anthropic: (apiKey, req, model) => callAnthropicAdapter(apiKey, req, model, fetchImpl),
  };
}
