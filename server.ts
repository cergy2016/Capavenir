import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildOrientationSystemInstruction, CoachContextPayload } from './server/ai/prompts';
import { isValidProviderId, redactPotentialSecrets } from './server/ai/providers';
import { AiGatewayService, EnvCredentialResolver } from './server/ai/service';
import { AiMessage, AiProviderError, AiTaskKind } from './server/ai/types';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isProduction = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT) || 3000;

const ALLOWED_AI_TASKS = new Set<AiTaskKind>([
  'coach',
  'career_guidance',
  'career_compare',
  'training_advice',
  'cv_review',
  'cover_letter',
  'interview_prep',
  'action_plan',
]);

function handleAiRouteError(res: express.Response, err: unknown) {
  if (err instanceof AiProviderError) {
    res.status(err.httpStatus).json({
      error: redactPotentialSecrets(err.message),
      code: err.code,
      provider: err.provider,
    });
    return;
  }

  const rawMsg =
    err instanceof Error ? err.message : 'Erreur inattendue lors de l’appel au service IA.';
  const safeMsg = redactPotentialSecrets(rawMsg);
  res.status(502).json({
    error: `Impossible de joindre le service IA pour le moment (${safeMsg}). Réessaie ou consulte un conseiller Psy-EN / CIO.`,
    code: 'PROVIDER_UNAVAILABLE',
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Point d'injection unique des identifiants : prêt à être remplacé par un
  // resolver BYOK chiffré par utilisateur lors d'une future migration.
  const aiGateway = new AiGatewayService(new EnvCredentialResolver());

  app.get('/api/health', async (_req, res) => {
    const capabilities = await aiGateway.getCapabilities();
    res.json({
      ok: true,
      coachConfigured: capabilities.anyConfigured,
      ...capabilities,
    });
  });

  app.post('/api/coach', async (req, res) => {
    const body = req.body as {
      messages?: AiMessage[];
      context?: CoachContextPayload;
      provider?: unknown;
      model?: unknown;
    };

    const messages = Array.isArray(body?.messages) ? body.messages : [];
    const sanitized = messages
      .filter(
        (m): m is AiMessage =>
          Boolean(m) &&
          (m.role === 'user' || m.role === 'assistant') &&
          typeof m.content === 'string' &&
          m.content.trim().length > 0
      )
      .slice(-10);

    if (sanitized.length === 0) {
      res.status(400).json({ error: 'Merci d’écrire une question avant d’envoyer.' });
      return;
    }

    const provider = isValidProviderId(body?.provider) ? body.provider : undefined;
    const model = typeof body?.model === 'string' ? body.model.trim() : undefined;

    try {
      const result = await aiGateway.completeChat({
        messages: sanitized,
        systemInstruction: buildOrientationSystemInstruction(body?.context, 'coach'),
        provider,
        model,
      });

      res.json(result);
    } catch (err) {
      handleAiRouteError(res, err);
    }
  });

  /**
   * Route centralisée pour les autres aides IA (orientation, comparaisons,
   * formations, CV/lettre, entretien, plan d'action).
   */
  app.post('/api/ai/assist', async (req, res) => {
    const body = req.body as {
      task?: unknown;
      prompt?: unknown;
      context?: CoachContextPayload;
      provider?: unknown;
      model?: unknown;
    };

    const prompt = typeof body?.prompt === 'string' ? body.prompt.trim() : '';
    if (!prompt) {
      res.status(400).json({ error: 'Merci de préciser ta demande avant d’envoyer.' });
      return;
    }

    const task: AiTaskKind =
      typeof body?.task === 'string' && ALLOWED_AI_TASKS.has(body.task as AiTaskKind)
        ? (body.task as AiTaskKind)
        : 'career_guidance';

    const provider = isValidProviderId(body?.provider) ? body.provider : undefined;
    const model = typeof body?.model === 'string' ? body.model.trim() : undefined;

    try {
      const result = await aiGateway.completeChat({
        messages: [{ role: 'user', content: prompt }],
        systemInstruction: buildOrientationSystemInstruction(body?.context, task),
        provider,
        model,
      });

      res.json(result);
    } catch (err) {
      handleAiRouteError(res, err);
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build introuvable. Exécute npm run build.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CapAvenir server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
