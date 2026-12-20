# Product Requirements Document — Objectif Sport

**Version:** 2.1  
**Last updated:** 2026-12-20  
**Status:** Site vitrine en production de contenu  
**Related docs:** [Sitemap](sitemap.md) · [Design system](../DESIGN.md) · [Specs](../specs/)

---

## 1. Résumé

Site vitrine **francophone** pour Objectif Sport : coaching et performance livrés **sur site (entreprise) ou à domicile** — pas de salle publique fixe.

Quatre entrées : **Entreprise**, **Club**, **Sportif**, **Stations**. Objectifs : informer, inspirer confiance, capturer des leads (audit B2B, contact, rendez-vous).

**Stack :** Nuxt 4, Nuxt Content, Tailwind CSS, Supabase, Resend, Vercel.

---

## 2. Vision & périmètre

### Objectifs

- Présenter l’offre Entreprise, Club et Sportif, plus le réseau de stations partenaires.
- Router chaque visiteur vers le bon parcours et les bons formulaires.
- Respecter RGPD : pages légales structurées. Pas de tracker d’audience.

### Hors scope v1

Comptes membres, réservation calendrier, e-commerce, blog, thème clair, multilingue, CRM, URLs EZTM finales, Matomo.

---

## 3. Audiences

| Audience | Intent principal | CTA principal |
| -------- | ---------------- | ------------- |
| **Entreprise** | Audit, formation, conception d’espaces | Demande d’audit |
| **Club** | Monitoring, staffing, événementiel | Contact |
| **Sportif** | Gym, Lab, Studio | Prendre RDV |
| **Stations** | Trouver une station Sport-Santé | Contact |
| **Général** | Équipe, légal | Contact |

---

## 4. Les trois zones (Sportif)

L’offre **Sportif** s’organise autour de **trois zones de travail**. Ce ne sont pas des adresses physiques : ce sont des **piliers de service** que Objectif Sport déploie chez le client ou à domicile.

| Zone | Rôle | Spec |
| ---- | ---- | ---- |
| **Le Gym** | Coaching musculaire et performance — préhab, réhab, réathlé | [specs/le-gym.md](../specs/le-gym.md) |
| **Le Lab** | Testing et soins — bilans, récupération, thérapie | [specs/le-lab.md](../specs/le-lab.md) |
| **Le Studio** | Cours collectifs — gymnastique, danse, pilates, yoga | [specs/le-studio.md](../specs/le-studio.md) |

Chaque zone a sa page dédiée (`/sportif/le-gym`, `/sportif/le-lab`, `/sportif/le-studio`).

**Fil rouge éditorial :** **consulting**, **soins**, **coaching**.

---

## 5. Architecture & navigation

Voir [sitemap.md](sitemap.md) pour la liste complète des routes.

```
/                         Homepage
/entreprise/*             Audit, Formation, Conception
/club/*                   Monitoring, Staffing, Événementiel
/sportif/*                Hub + Le Gym, Le Lab, Le Studio
/equipe                   Équipe + profils
/stations                 Réseau de stations
/contact                  Contact
/rdv                      Demande de rendez-vous
/audit                    Demande d’audit Entreprise
/admin                    Espace admin (auth Supabase)
/*                        Mentions, CGU, confidentialité
```

Nav principale : **Entreprise · Club · Sportif · Équipe · Stations · Contact · RDV**. Footer avec liens légaux.

---

## 6. Exigences fonctionnelles (résumé)

| Zone | Exigences clés |
| ---- | -------------- |
| **Homepage** | Blocs audience, hero dark |
| **Pages service** | 3 Entreprise + 3 Club + 3 Sportif |
| **Sportif** | 3 pages zone conformes aux [specs](../specs/) |
| **Équipe** | Profils lus depuis Supabase |
| **Stations** | Liste, recherche, filtre SMR / santé mentale / autre, carte par département |
| **Contact / RDV** | Validation + envoi Resend vers `contact@objsport.fr` |
| **Audit** | Formulaire dédié, lié aux CTA Entreprise |
| **Admin** | Comptes Supabase nominatifs, CRUD membres et stations |
| **Légal** | Mentions, CGU, confidentialité. SIRET et adresse à compléter. Pas de bannière tant qu’il n’y a pas de tracker. |

Design : [DESIGN.md](../DESIGN.md) — dark only, mobile-first, WCAG 2.1 AA.

---

## 7. Technique

Nuxt 4 · Vue 3 · TypeScript · Nuxt Content · Tailwind v4 · `@nuxtjs/seo` · Supabase · Resend · secrets en variables d’environnement Vercel.

`indexable` reste `false` tant que le site n’est pas lancé.

---

## 8. Critères d’acceptation v1

- [x] Homepage et parcours Entreprise / Club / Sportif
- [x] Pages service Entreprise et Club
- [x] 3 pages zone Sportif selon specs
- [x] Formulaires contact, RDV et audit
- [x] Équipe et stations depuis Supabase
- [x] Pages légales structurées
- [x] Français, dark theme, responsive
- [ ] `indexable: true` au lancement
- [ ] SIRET, raison sociale et adresse légale

---

## Historique

| Version | Date | Changements |
| ------- | ---- | ----------- |
| 1.0 | 2026-05-17 | PRD initial |
| 1.1 | 2026-05-18 | Positionnement sans lieu fixe |
| 2.0 | 2026-06-14 | PRD allégé ; détail des zones Sportif extrait vers `specs/` |
| 2.1 | 2026-12-20 | Stations, RDV, admin, pages service, légal provisoire |
