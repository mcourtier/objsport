export interface ServicePageContent {
  slug: string
  title: string
  description: string
  hero: {
    title: string
    titleAccent: string
    tagline: string
    description: string
    backgroundImage: string
    backgroundImageAlt: string
  }
  intro: string
  items: { title: string; description: string }[]
  ctaLabel: string
  ctaTo: string
}

export const entrepriseServicePages: ServicePageContent[] = [
  {
    slug: 'audit',
    title: 'Audit',
    description:
      'Audit entreprise Objectif Sport : consulting, analyse des risques, des postes et des besoins, stratégie RH.',
    hero: {
      title: 'Audit',
      titleAccent: 'Stratégie & diagnostic',
      tagline: 'Consulting',
      description:
        'Analyse des risques, des postes et des besoins — pour bâtir une stratégie RH Santé & Performance.',
      backgroundImage: '/images/hero/entreprise.png',
      backgroundImageAlt:
        'Sportif en étirements dynamiques — audit entreprise Objectif Sport',
    },
    intro:
      'L’audit pose le diagnostic. Objectif Sport observe le terrain, mesure les risques et propose une programmation adaptée. Prestation sur devis.',
    items: [
      { title: 'Consulting', description: 'Accompagnement stratégique auprès de la direction et des RH.' },
      { title: 'Analyse risque', description: 'Repérage des facteurs de TMS et de baisse de vigilance.' },
      { title: 'Analyse poste', description: 'Observation des postes et des gestes professionnels.' },
      { title: 'Analyse besoin', description: 'Besoins des équipes, programmes obsolètes, lassitude.' },
      { title: 'Stratégie RH', description: 'Feuille de route Santé & Performance alignée sur l’organisation.' },
      { title: 'Logistique', description: 'Organisation des interventions sur site.' },
      { title: 'Modélisation', description: 'Scénarios d’intervention et de suivi.' },
      { title: 'Programmation', description: 'Calendrier des actions après diagnostic.' },
      { title: 'Conseils', description: 'Recommandations opérationnelles pour les managers.' },
      { title: 'Feed back / KPI', description: 'Restitution et indicateurs de suivi.' },
    ],
    ctaLabel: 'Demander un audit',
    ctaTo: '/audit',
  },
  {
    slug: 'formation',
    title: 'Formation',
    description:
      'Formation entreprise Objectif Sport : Zéro TMS, team building, workshops, conférences, coaching et soins.',
    hero: {
      title: 'Formation',
      titleAccent: 'Opération terrain',
      tagline: 'Coaching',
      description:
        'Formations Zéro TMS, ateliers et coaching — pour ancrer la prévention dans le quotidien des équipes.',
      backgroundImage: '/images/hero/entreprise.png',
      backgroundImageAlt:
        'Sportif en étirements dynamiques — formation entreprise Objectif Sport',
    },
    intro:
      'Anciennement Opération. Les interventions se font sur site, avec des thérapeutes du sport professionnel. PEC formation / CE possible. Sur devis.',
    items: [
      { title: 'Formation Zéro TMS', description: 'Prévention des troubles musculo-squelettiques au poste.' },
      { title: 'Team building', description: 'Sessions collectives autour du mouvement et de la cohésion.' },
      { title: 'Workshop', description: 'Ateliers pratiques sur un geste, une posture ou un risque métier.' },
      { title: 'Conférence', description: 'Temps de sensibilisation pour un collectif ou un comité.' },
      { title: 'Monitoring appli', description: 'Suivi digital des actions et des retours terrain.' },
      { title: 'Coaching et training', description: 'Encadrement individuel ou en petit groupe.' },
      { title: 'Soins à la carte', description: 'Interventions de soin selon les besoins des collaborateurs.' },
    ],
    ctaLabel: 'Nous contacter',
    ctaTo: '/contact',
  },
  {
    slug: 'conception',
    title: 'Conception',
    description:
      'Conception d’espaces bien-être en entreprise : affichage, corners Health, Relax, Workout et intégration de professionnels.',
    hero: {
      title: 'Conception',
      titleAccent: 'Espaces & intégration',
      tagline: 'Consulting',
      description:
        'Créer les lieux et les supports qui installent la santé dans l’entreprise, de façon discrète et durable.',
      backgroundImage: '/images/hero/entreprise.png',
      backgroundImageAlt:
        'Sportif en étirements dynamiques — conception d’espaces Objectif Sport',
    },
    intro:
      'Conception d’espaces co-working santé : Pause&Vous, Bouge&Vous. Affichage, corners et intégration de professionnels. Sur devis.',
    items: [
      { title: 'Affichage', description: 'Supports visibles pour rappeler les bons gestes.' },
      { title: 'Supports', description: 'Outils pédagogiques pour les équipes et les managers.' },
      { title: 'Corner Health', description: 'Espace dédié à la santé au travail.' },
      { title: 'Corner Relax', description: 'Espace de récupération et de décompression.' },
      { title: 'Corner Workout', description: 'Espace de mouvement et de renforcement.' },
      { title: 'Corner Outdoor', description: 'Pratique en extérieur quand le site le permet.' },
      { title: 'Intégration pros', description: 'Présence de professionnels santé et sport dans l’organisation.' },
    ],
    ctaLabel: 'Nous contacter',
    ctaTo: '/contact',
  },
]

export const clubServicePages: ServicePageContent[] = [
  {
    slug: 'monitoring',
    title: 'Monitoring',
    description:
      'Monitoring club Objectif Sport : constat, suivi digital et rapports en temps réel.',
    hero: {
      title: 'Monitoring',
      titleAccent: 'Constat & suivi',
      tagline: 'Consulting',
      description:
        'Constater, suivre et restituer — un contrôle digital qui coordonne le staff et le terrain.',
      backgroundImage: '/images/hero/club.png',
      backgroundImageAlt:
        'Sportif en saut explosif — monitoring club Objectif Sport',
    },
    intro:
      'Le monitoring sert les clubs en surcroît d’activité, en compétition ou en suivi de joueurs satellites. Contrôle digital et rapports en temps réel.',
    items: [
      { title: 'Constat', description: 'État des lieux de l’effectif et des besoins du staff.' },
      { title: 'Suivi', description: 'Observation continue des joueurs et des charges.' },
      { title: 'Rapports', description: 'Restitution en temps réel pour la coordination.' },
      { title: 'Communication', description: 'Lien entre staff médical, technique et dirigeants.' },
    ],
    ctaLabel: 'Nous contacter',
    ctaTo: '/contact',
  },
  {
    slug: 'staffing',
    title: 'Staffing',
    description:
      'Staffing club Objectif Sport : renfort, assistance, permanence, coordination, training et workshop.',
    hero: {
      title: 'Staffing',
      titleAccent: 'Renfort de terrain',
      tagline: 'Soins • Coaching',
      description:
        'Des pros du sport de haut niveau, disponibles quand l’effectif ou le calendrier l’exigent.',
      backgroundImage: '/images/hero/club.png',
      backgroundImageAlt:
        'Sportif en saut explosif — staffing club Objectif Sport',
    },
    intro:
      'Renfort logistique et opérationnel : manque d’effectifs, turn-over, compétitions exceptionnelles. Notre ADN : nous venons du terrain.',
    items: [
      { title: 'Renfort', description: 'Professionnels en soutien du staff en place.' },
      { title: 'Assistance', description: 'Appui ponctuel sur une période ou un déplacement.' },
      { title: 'Permanence', description: 'Présence régulière selon le calendrier du club.' },
      { title: 'Coordination', description: 'Organisation des interventions et des relais.' },
      { title: 'Training', description: 'Encadrement des séances et du retour au terrain.' },
      { title: 'Workshop', description: 'Temps de transmission pour le staff et les joueurs.' },
    ],
    ctaLabel: 'Nous contacter',
    ctaTo: '/contact',
  },
  {
    slug: 'evenementiel',
    title: 'Événementiel',
    description:
      'Événementiel club Objectif Sport : matchs, shows, stages et résidences.',
    hero: {
      title: 'Événementiel',
      titleAccent: 'Matchs, stages, résidences',
      tagline: 'De l’entraînement à la compétition',
      description:
        'Couverture santé et performance pendant les temps forts du club.',
      backgroundImage: '/images/hero/club.png',
      backgroundImageAlt:
        'Sportif en saut explosif — événementiel club Objectif Sport',
    },
    intro:
      'Objectif Sport accompagne les clubs sur les matchs, shows, stages et résidences, de l’entraînement à la compétition.',
    items: [
      { title: 'Matchs', description: 'Présence et soins autour des rencontres.' },
      { title: 'Shows', description: 'Couverture des événements et démonstrations.' },
      { title: 'Stages', description: 'Encadrement santé et performance pendant les stages.' },
      { title: 'Résidence', description: 'Accompagnement sur une période continue.' },
    ],
    ctaLabel: 'Nous contacter',
    ctaTo: '/contact',
  },
]

export function getEntrepriseServicePage(slug: string) {
  return entrepriseServicePages.find((page) => page.slug === slug)
}

export function getClubServicePage(slug: string) {
  return clubServicePages.find((page) => page.slug === slug)
}
