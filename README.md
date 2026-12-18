# CapAvenir — Compagnon d’orientation (14–25 ans, France)

Application d’orientation professionnelle, de découverte des formations en France et de passage à l’action (questionnaire RIASEC en 36 questions, 250 fiches métiers, simulateur de parcours, défi des 30 jours, rencontre pro, atelier CV et Coach IA).

## Architecture IA modulaire & préparation BYOK

L’architecture IA côté backend (`server/ai/`) est volontairement découplée des fournisseurs et du stockage des clés afin de préparer une future migration BYOK hors environnement contraint :

- `server/ai/types.ts` : définit `AiProviderId` (`gemini` | `openai` | `anthropic`), `AiTaskKind`, ainsi que l’interface `AiCredentialResolver` (`resolveKey(provider, userId)`).
- `server/ai/providers.ts` : encapsule les adaptateurs **Google Gemini**, **OpenAI** et **Anthropic Claude**, les listes de modèles autorisés et le masquage automatique d’éventuels secrets dans les erreurs (`redactPotentialSecrets`).
- `server/ai/service.ts` : orchestre les appels via `AiGatewayService` et utilise actuellement `EnvCredentialResolver` (variables serveur). Lors d’une future migration vers un backend autorisant la saisie utilisateur BYOK, il suffit d’injecter un resolver chiffré par utilisateur implémentant `AiCredentialResolver` sans modifier les routes `/api/*` ni les composants frontend existants.
- `server.ts` : centralise les appels IA sur `/api/coach` et `/api/ai/assist` sans jamais exposer de clés au navigateur.

> **Note environnement :** la saisie directe de clés API par l’utilisateur dans le frontend (BYOK) n’est pas activée dans cet environnement car les règles de la plateforme interdisent les formulaires frontend de clés API. Toutes les fonctionnalités non liées à l’IA fonctionnent sans aucune clé.

## Lancer CapAvenir en local sur votre ordinateur

### Prérequis
- Node.js 20+ (Node 22+ recommandé)

### 1. Installer les dépendances
```bash
npm install
```

### 2. Configurer une clé API côté serveur local (optionnel, uniquement pour les fonctions IA)
Copiez `.env.example` vers `.env` à la racine du projet :

```bash
cp .env.example .env
```

Renseignez au choix une ou plusieurs clés côté serveur dans `.env` (ignoré par Git) :

```env
GEMINI_API_KEY="VOTRE_CLE_GEMINI"
OPENAI_API_KEY=""
ANTHROPIC_API_KEY=""
```

### 3. Démarrer l’application
```bash
npm run dev
```

Ouvrez ensuite `http://localhost:3000` dans votre navigateur.

### Build de production local
```bash
npm run build
npm start
```
