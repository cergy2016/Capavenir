import test from 'node:test';
import assert from 'node:assert/strict';
import { AiGatewayService, EnvCredentialResolver } from './service';
import { AiCredentialResolver, AiProviderError, AiProviderId } from './types';
import { redactPotentialSecrets, resolveAllowedModel } from './providers';
import { buildOrientationSystemInstruction } from './prompts';

test('EnvCredentialResolver détecte les clés configurées sans jamais exposer les secrets dans getCapabilities', async () => {
  const resolver = new EnvCredentialResolver({
    GEMINI_API_KEY: 'MY_GEMINI_API_KEY', // placeholder ignoré
    OPENAI_API_KEY: 'sk-test-1234567890abcdef',
    ANTHROPIC_API_KEY: '',
  });

  const service = new AiGatewayService(resolver);
  const caps = await service.getCapabilities();

  assert.equal(caps.anyConfigured, true);
  assert.deepEqual(caps.configuredProviders, ['openai']);
  assert.equal(caps.architectureMode, 'server_env_with_byok_abstraction');

  const serialized = JSON.stringify(caps);
  assert.equal(serialized.includes('sk-test-1234567890abcdef'), false);
});

test('AiGatewayService supporte un resolver BYOK personnalisé par utilisateur sans modifier les adaptateurs', async () => {
  const userVault = new Map<string, Partial<Record<AiProviderId, string>>>([
    ['user-alice', { anthropic: 'sk-ant-alice-secret-key-9999' }],
    ['user-bob', { gemini: 'AIzaSyBobSecretKey01234567890123' }],
  ]);

  const byokResolver: AiCredentialResolver = {
    async resolveKey(provider, userId) {
      const key = userId ? userVault.get(userId)?.[provider] : undefined;
      return key ? { provider, apiKey: key, source: 'byok_vault' } : null;
    },
    async listConfiguredProviders(userId) {
      const entry = userId ? userVault.get(userId) : undefined;
      if (!entry) return [];
      return (Object.keys(entry) as AiProviderId[]).filter((p) => Boolean(entry[p]));
    },
  };

  const calls: Array<{ provider: AiProviderId; apiKey: string; model: string }> = [];
  const service = new AiGatewayService(byokResolver, {
    gemini: async (apiKey, _req, model) => {
      calls.push({ provider: 'gemini', apiKey, model });
      return { reply: 'Réponse Gemini pour Bob', provider: 'gemini', model };
    },
    openai: async (apiKey, _req, model) => {
      calls.push({ provider: 'openai', apiKey, model });
      return { reply: 'Réponse OpenAI', provider: 'openai', model };
    },
    anthropic: async (apiKey, _req, model) => {
      calls.push({ provider: 'anthropic', apiKey, model });
      return { reply: 'Réponse Claude pour Alice', provider: 'anthropic', model };
    },
  });

  const aliceRes = await service.completeChat({
    userId: 'user-alice',
    messages: [{ role: 'user', content: 'Quel BTS choisir ?' }],
    systemInstruction: buildOrientationSystemInstruction(undefined, 'training_advice'),
  });
  assert.equal(aliceRes.provider, 'anthropic');
  assert.equal(aliceRes.reply, 'Réponse Claude pour Alice');

  const bobRes = await service.completeChat({
    userId: 'user-bob',
    messages: [{ role: 'user', content: 'Des métiers manuels ?' }],
    systemInstruction: buildOrientationSystemInstruction(undefined, 'career_guidance'),
  });
  assert.equal(bobRes.provider, 'gemini');
  assert.equal(bobRes.reply, 'Réponse Gemini pour Bob');

  await assert.rejects(
    () =>
      service.completeChat({
        userId: 'user-charlie',
        messages: [{ role: 'user', content: 'Bonjour' }],
        systemInstruction: 'test',
      }),
    (err: unknown) => err instanceof AiProviderError && err.code === 'NOT_CONFIGURED' && err.httpStatus === 503
  );
});

test('redactPotentialSecrets et resolveAllowedModel protègent les secrets et restreignent les modèles', () => {
  const dirty = 'Failed with key AIzaSyFakeKey12345678901234567 and sk-abcdef12345678901234';
  const clean = redactPotentialSecrets(dirty);
  assert.equal(clean.includes('AIzaSy'), false);
  assert.equal(clean.includes('sk-abcdef'), false);

  assert.equal(resolveAllowedModel('gemini', 'gemini-1.5-pro'), 'gemini-4-hydrogen');
  assert.equal(resolveAllowedModel('openai', 'gpt-4o'), 'gpt-4o');
  assert.equal(resolveAllowedModel('anthropic', 'unknown-model'), 'claude-3-5-haiku-latest');
});
