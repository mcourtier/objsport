# Objectif Sport

Site vitrine Nuxt 4 pour Objectif Sport.

## Setup

```bash
pnpm install
cp .env.example .env
```

Renseigner Supabase, Resend et l’expéditeur e-mail dans `.env`.

Créer les comptes admin dans Supabase Auth. Désactiver les inscriptions publiques.

## Dev

```bash
pnpm dev
```

Le serveur écoute `http://localhost:3100`.

- Site public : `/`
- Admin : `/admin/login`

## Scripts

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm test:e2e
```

La CI GitHub lance lint, typecheck, build et Playwright. Les secrets `NUXT_PUBLIC_SUPABASE_URL`, `NUXT_PUBLIC_SUPABASE_ANON_KEY` et `NUXT_SUPABASE_SERVICE_ROLE_KEY` doivent être définis sur le dépôt.

## Données

- Équipe et stations : Supabase (`team_members`, `stations`)
- Admin : CRUD via `/api/admin/**` après connexion
- Contact et RDV : Resend vers `contact@objsport.fr`
