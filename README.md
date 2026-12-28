# Objectif Sport

Site vitrine Nuxt 4 pour Objectif Sport.

## Setup

```bash
pnpm install
cp .env.example .env
```

Renseigner Supabase, Resend, l’expéditeur e-mail et `NUXT_ADMIN_EMAILS` dans `.env`.

Créer les comptes admin dans Supabase Auth. Désactiver les inscriptions publiques.
Un compte authentifié n’accède à l’admin que s’il figure dans `NUXT_ADMIN_EMAILS` ou s’il a `app_metadata.admin = true`.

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
