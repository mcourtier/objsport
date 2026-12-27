export const v2Routes = {
  home: '/v2',
  sportifs: '/v2/sportifs',
  clubs: '/v2/clubs',
  entreprise: '/v2/entreprise',
  agences: '/v2/agences',
  stations: '/v2/stations',
  academie: '/v2/academie',
  cockpit: '/v2/cockpit',
  staff: '/v2/staff',
} as const

export const v2Nav = [
  { to: '/v2/staff', label: 'Notre ADN', chapter: 'savoir-faire' },
  { to: '/v2/stations', label: 'Les Stations', chapter: 'stations' },
  { to: '/v2/sportifs', label: 'Particuliers & sportifs', chapter: 'sportifs' },
  { to: '/v2/clubs', label: 'Clubs & talents', chapter: 'clubs' },
  { to: '/v2/entreprise', label: 'Entreprises', chapter: 'entreprise' },
  { to: '/v2/academie', label: 'Notre expertise', chapter: 'expertise' },
] as const

export const v2ChapterByPath: Record<string, string> = {
  '/v2/stations': 'stations',
  '/v2/sportifs': 'sportifs',
  '/v2/clubs': 'clubs',
  '/v2/agences': 'clubs',
  '/v2/entreprise': 'entreprise',
  '/v2/academie': 'expertise',
  '/v2/cockpit': 'expertise',
  '/v2/staff': 'savoir-faire',
}

export const v2Content = {
  hero: {
    tagline: 'Le haut niveau. Sur tous les terrains.',
    showTagline: true,
    title: 'Et si vous aviez le staff du <strong>haut niveau</strong>',
    titleAccent: 'à vos côtés ?',
    description:
      'Objectif Sport construit et coordonne un staff santé-performance adapté à votre ambition. Nous réunissons soins, prévention, récupération, accompagnement et expertise du terrain.',
    backgroundImage: '/images/v2/hero.webp',
    backgroundImageAlt:
      'Un professionnel accompagne une sportive dans un espace de santé de performance.',
    ctaLabel: 'Prendre RDV',
    ctaTo: '/rdv',
  },

  ways: [
    {
      title: 'En Station',
      text: 'Un réseau en clinique',
      icon: 'material-symbols-light:home-work-outline',
    },
    {
      title: 'Sur votre terrain',
      text: 'Des staffs mobiles et complémentaires',
      icon: 'material-symbols-light:group-outline',
    },
    {
      title: 'Dans la durée',
      text: 'Le cockpit digital EZTM',
      icon: 'material-symbols-light:analytics-outline',
    },
  ],

  choiceTitle: 'Quel est votre terrain de jeu ?',
  choiceLead: 'Choisissez le profil qui vous correspond.',
  choiceImage: '/images/v2/choice.jpg',
  choiceImageAlt:
    'Sportifs en Station, intervention en match, équipe entreprise et staff au bord du terrain.',
  audiences: [
    {
      id: 'sportifs',
      title: 'Particuliers & sportifs',
      icon: 'material-symbols-light:footprint-outline',
      question: 'Vous voulez bouger, reprendre ou progresser ?',
      description:
        'Bilan initial (Contrôle Technique), soins à la carte, sessions et suivi en Station. À tous les âges et niveaux.',
      to: '/v2/sportifs',
      cta: 'Mon parcours',
    },
    {
      id: 'clubs',
      title: 'Clubs & fédérations',
      icon: 'material-symbols-light:shield-outline',
      question: 'Vous voulez renforcer votre staff ?',
      description:
        'Staffing, consulting, staffs nomades ou complémentaires. Des experts mobilisés selon vos besoins.',
      to: '/v2/clubs',
      cta: 'Mon staff sportif',
    },
    {
      id: 'entreprise',
      title: 'Entreprises',
      icon: 'material-symbols-light:business-center-outline',
      question: 'Vous voulez prendre soin de vos équipes ?',
      description:
        'Journées santé-performance, prévention, ateliers et accompagnement adapté à vos collaborateurs.',
      to: '/v2/entreprise',
      cta: 'Mon projet entreprise',
    },
    {
      id: 'agences',
      title: 'Agences & agents',
      icon: 'material-symbols-light:star-outline',
      question: 'Vous accompagnez des talents ?',
      description:
        'Un staff complet autour de vos sportifs : conseils, encadrement, suivi et accompagnement opérationnel.',
      to: '/v2/agences',
      cta: 'Le staff de mes talents',
    },
  ],


  model: {
    eyebrow: 'Notre organisation',
    title: 'Un staff. Une zone.\nUne culture.',
    lead: 'Une seule agence, trois composantes complémentaires, réunies par une même expertise : votre santé de performance.',
    items: [
      {
        href: '/v2/staff',
        role: 'Votre staff',
        title: 'L’Agence',
        icon: 'material-symbols-light:diversity-1-outline',
        text: 'Coordonner le réseau et mobiliser les experts : staffing, consulting, interventions en clubs et en entreprise, à partir de notre base en Station.',
        cta: 'Découvrir notre agence',
      },
      {
        href: '/v2/stations',
        role: 'Votre zone',
        title: 'La Station',
        icon: 'material-symbols-light:home-work-outline',
        text: 'Le socle physique du réseau, en clinique : Le Lab, Le Gym et Le Studio, le Contrôle Technique et la Collection de services, pour les sportifs et les non-sportifs.',
        cta: 'Découvrir les Stations',
      },
      {
        href: '/v2/academie',
        role: 'Votre culture',
        title: 'L’Académie',
        icon: 'material-symbols-light:school-outline',
        text: 'Transmettre les méthodes et connaissances du haut niveau à travers les formations, workshops, conférences et expériences pédagogiques.',
        cta: 'Découvrir L’Académie',
      },
    ],
    image: '/images/v2/model.jpg',
    imageAlt:
      'Le staff Objectif Sport et l’architecture d’une Station santé de performance.',
    cockpitTitle: 'Le cockpit santé de performance',
    cockpitText:
      'Le socle digital commun : organiser les évaluations, les programmes, la coordination et le suivi entre les personnes accompagnées, les staffs et les Stations, dans un cadre adapté aux professionnels et aux usages.',
  },

  strip: {
    strong: 'Un staff. Une zone. Une culture.',
    text: 'Une unique expertise : votre santé de performance.',
  },

  stations: {
    title: 'Les Stations',
    promise: 'Un réseau de Stations santé de performance.',
    lead: 'Objectif Sport développe un réseau de Stations santé de performance implantées au sein de cliniques. Véritables points d’ancrage physiques, elles réunissent des espaces dédiés, un staff d’experts, le cockpit digital EZTM et des services à la carte.',
    links: [
      { href: '#stations', label: 'Le réseau' },
      { href: '#collection', label: 'La Collection' },
      { href: '#controle-technique', label: 'Le Contrôle Technique' },
      { href: '#commotion', label: 'Assistance Commotion AC2C' },
    ],
    image: '/images/v2/station-architecture.webp',
    imageAlt:
      'Projection architecturale d’une Station Objectif Sport : accueil, écrans EZTM, bornes tactiles, espaces Lab, Gym et Studio.',
    access: [
      {
        title: 'À chacun sa performance.',
        text: 'Sportif amateur ou professionnel, jeune adulte, senior, personne non sportive ou en reprise d’activité : la Station s’adresse à toutes celles et ceux qui souhaitent prendre soin de leur santé, retrouver des capacités, préserver leur autonomie ou progresser.',
      },
      {
        title: 'Une prise en charge globale.',
        text: 'Le suivi ne se limite pas à la condition physique : il associe mouvement, capacités fonctionnelles, récupération, sommeil et dimensions cognitives, selon les besoins et les évaluations pertinentes.',
        strong: 'Physiologique et cognitive.',
      },
    ],
    reception: {
      title: 'L’Accueil',
      strong: 'S’orienter & accéder au cockpit.',
      text: 'Des écrans interactifs et des bornes tactiles pour visualiser EZTM, découvrir les espaces et les services de la Station, et orienter son parcours selon les autorisations prévues.',
    },
    spaces: [
      {
        name: 'Le Lab',
        color: 'lab' as const,
        icon: 'material-symbols-light:science-outline',
        to: '/sportif/le-lab',
        purpose: 'Évaluer & soigner.',
        text: 'Bilans, tests fonctionnels et cognitifs, soins individualisés, évaluations spécifiques et orientation vers les professionnels concernés.',
      },
      {
        name: 'Le Gym',
        color: 'gym' as const,
        icon: 'material-symbols-light:exercise-outline',
        to: '/sportif/le-gym',
        purpose: 'Bouger & renforcer.',
        text: 'Travail fonctionnel, préparation physique, réathlétisation, activité physique adaptée et progression individuelle ou en groupe.',
      },
      {
        name: 'Le Studio',
        color: 'studio' as const,
        icon: 'material-symbols-light:diversity-4-outline',
        to: '/sportif/le-studio',
        purpose: 'Mobiliser & récupérer.',
        text: 'Mobilité, souplesse, respiration, récupération active, équilibre et séances guidées en petit groupe ou en collectif.',
      },
    ],
    partners:
      'Une équipe associant kinésithérapeutes et professionnels de l’activité physique adaptée, complétée par d’autres expertises selon les besoins. Une culture commune et un environnement de clinique.',
  },

  sportifs: {
    title: 'Particuliers & sportifs',
    promise: 'Votre santé, votre performance.',
    lead: 'Quel que soit votre âge, votre niveau d’activité ou votre objectif, la Station vous accompagne : mieux bouger, reprendre une activité, retrouver des capacités, préserver votre autonomie ou optimiser votre pratique sportive.',
    image: '/images/v2/hero.webp',
    imageAlt:
      'Un professionnel accompagne une sportive dans un espace de santé de performance.',
    items: [
      {
        title: 'Soins à la carte',
        icon: 'material-symbols-light:healing-outline',
        text: 'Accéder aux soins individualisés et aux professionnels adaptés à votre situation, qu’elle soit liée au sport ou à la vie quotidienne.',
      },
      {
        title: 'Évaluation & prévention',
        icon: 'material-symbols-light:monitor-heart-outline',
        text: 'Contrôle Technique, bilans et tests physiologiques et cognitifs selon vos besoins, avec orientation et suivi adaptés.',
      },
      {
        title: 'Réathlétisation & préparation',
        icon: 'material-symbols-light:steps-outline',
        text: 'Accompagnement de la reprise du mouvement pour tous et du retour à la pratique sportive lorsque c’est votre objectif.',
      },
      {
        title: 'Récupération & suivi premium',
        icon: 'material-symbols-light:spa-outline',
        text: 'Récupération, gestion de la charge, hygiène de vie et organisation d’un suivi personnalisé selon vos objectifs et votre calendrier.',
      },
    ],
    note: 'Interventions et modalités définies avec les professionnels concernés, selon votre situation.',
  },

  collection: {
    parent: 'Des services à la carte',
    title: 'La Collection',
    promise: 'Prévenir. Soigner. Récupérer.',
    lead: 'Une carte de services à la carte, organisée autour de votre Contrôle Technique et de vos objectifs. Le programme et l’encadrement sont adaptés à votre situation.',
    axes: [
      {
        title: 'Prévention',
        text: 'Bilans, tests fonctionnels et cognitifs, équilibre, mobilité, analyse du mouvement et coaching préventif.',
      },
      {
        title: 'Soin',
        text: 'Soins individuels, rééducation fonctionnelle et réathlétisation, au sein du champ de compétence des professionnels concernés.',
      },
      {
        title: 'Récupération',
        text: 'Mobilité, récupération active, respiration, sommeil et accompagnement physique et cognitif selon les besoins.',
      },
    ],
    sessionsTitle: 'Les trois formats de sessions.',
    sessions: [
      {
        title: 'Session individuelle',
        duration: '45 min',
        meta: '1 personne · Kinésithérapeute',
        text: 'Prévention, soins, récupération et coaching individuel, en fonction du parcours.',
        cta: 'Demander une session',
      },
      {
        title: 'Small Group',
        duration: '45 min',
        meta: '3 personnes maximum · APA',
        text: 'Coaching ciblé, mobilité, prévention et récupération en petit groupe encadré.',
        cta: 'Découvrir le Small Group',
      },
      {
        title: 'Cours collectif',
        duration: '60 min',
        meta: '8 personnes maximum · APA',
        text: 'Mobilité, réathlétisation, prévention et récupération active, selon les capacités et les objectifs.',
        cta: 'Découvrir les collectifs',
      },
    ],
    note: 'APA : activité physique adaptée. Les formats et les professionnels mobilisés sont déterminés selon les besoins, les indications et les disponibilités de la Station.',
    modulesTitle: 'Modules experts',
    modules:
      'Bilans complémentaires selon le besoin : tests fonctionnels, isocinétique, anthropométrie, impédancemétrie, analyse du geste, équilibre, sommeil et cognition. Disponibilité selon la Station.',
  },

  controle: {
    parent: 'Le point de départ des parcours',
    title: 'Le Contrôle Technique',
    lead: 'Un premier bilan individuel avec un kinésithérapeute pour comprendre votre situation, vos capacités, vos besoins et vos objectifs.',
    duration: '75 min',
    durationLabel: 'Un bilan d’entrée personnalisé',
    description:
      'Mobilité, force, fonction, équilibre, sommeil, récupération et dimensions cognitives selon les besoins. Des modules experts peuvent compléter le bilan initial.',
    steps: [
      { title: 'Identifier mes besoins', text: 'Échanger, évaluer, comprendre.' },
      {
        title: 'Définir mes objectifs',
        text: 'Choisir les évaluations et modules utiles.',
      },
      {
        title: 'Construire mon parcours',
        text: 'Sélectionner les services et le format adapté.',
      },
      {
        title: 'Réaliser mon accompagnement',
        text: 'Mettre en pratique les séances et programmes.',
      },
      {
        title: 'Mesurer mon évolution',
        text: 'Réévaluer, ajuster et suivre les progrès.',
      },
    ],
  },

  commotion: {
    parent: 'Un parcours unique & spécialisé',
    title: 'Assistance Commotion AC2C',
    promise: '1 Choc, 1 Clic.',
    lead: 'Les Stations Objectif Sport font partie du réseau Assistance Commotion AC2C. Un service dédié à la prise en charge des sportifs commotionnés, dès l’accident crânien.',
    text: 'De l’alerte et de l’orientation initiales au suivi, jusqu’à la coordination du retour au sport lorsque les professionnels habilités le permettent : un parcours qui associe les dimensions physiologiques et cognitives.',
    note: 'Ce service n’est pas destiné à remplacer les secours ni les soins d’urgence.',
    image: '/images/v2/ac2c.png',
    imageAlt: 'Assistance Commotion — 1 choc, 1 clic',
    steps: [
      {
        title: 'Dès l’accident crânien',
        text: 'Signalement, information et orientation vers l’évaluation professionnelle appropriée.',
      },
      {
        title: 'Évaluation et suivi',
        text: 'Coordination des professionnels, suivi des symptômes et évaluations adaptées, notamment physiologiques et cognitives.',
      },
      {
        title: 'Retour au sport',
        text: 'Accompagnement du parcours de reprise, en lien avec l’encadrement et les décisions médicales.',
      },
    ],
  },

  clubs: {
    title: 'Clubs & fédérations',
    promise: 'Un staff adapté à vos ambitions.',
    lead: 'Une expertise du terrain, au service des clubs professionnels, des fédérations, des équipes et des structures sportives. Des solutions modulables selon votre organisation.',
    photos: [
      {
        src: '/images/v2/clubs-bord-terrain.jpg',
        alt: 'Deux professionnels en veste bleue observant le terrain de sport.',
        caption: 'Au bord du terrain',
      },
      {
        src: '/images/v2/clubs-intervention.jpg',
        alt: 'Intervention du staff médical auprès d’un joueur pendant un match de football.',
        caption: 'Intervention en match',
      },
    ],
    items: [
      {
        title: 'Staffing',
        icon: 'material-symbols-light:person-search-outline',
        text: 'Identifier, mobiliser et coordonner les profils médicaux, paramédicaux et santé-performance adaptés à votre projet, pour des missions ponctuelles ou de plus longue durée.',
      },
      {
        title: 'Staffs nomades',
        icon: 'material-symbols-light:luggage-outline',
        text: 'Déployer un environnement humain mobile autour de vos stages, rassemblements, déplacements, compétitions ou événements sportifs.',
      },
      {
        title: 'Staffs complémentaires',
        icon: 'material-symbols-light:group-add-outline',
        text: 'Renforcer votre staff en place, répondre à un besoin d’expertise spécifique et apporter un soutien ciblé en respectant votre organisation et ses responsabilités.',
      },
      {
        title: 'Consulting & organisation',
        icon: 'material-symbols-light:chart-data-outline',
        text: 'Accompagner la structuration de votre dispositif santé-performance : audit, organisation, coordination, méthodes, outils et projets de développement.',
      },
    ],
    note: 'Composition et disponibilité du staff définies selon la mission, le calendrier et les besoins.',
  },

  agencies: {
    title: 'Une agence aussi pour vos agences.',
    lead: 'Agents, nous recréons un staff complet autour de vos talents. Un environnement santé de performance sur mesure qui complète votre accompagnement et s’adapte aux exigences, au calendrier et à la mobilité de chaque sportif.',
    image: '/images/v2/clubs-bord-terrain.jpg',
    imageAlt: 'Deux professionnels en veste bleue observant le terrain de sport.',
    items: [
      {
        title: 'Conseils',
        icon: 'material-symbols-light:headset-mic-outline',
        text: 'Identifier les besoins du sportif, définir ses priorités et mobiliser les expertises adaptées à son parcours.',
      },
      {
        title: 'Encadrement',
        icon: 'material-symbols-light:supervisor-account-outline',
        text: 'Composer et coordonner un staff pluridisciplinaire : santé, préparation physique, récupération et autres expertises selon la mission.',
      },
      {
        title: 'Suivi',
        icon: 'material-symbols-light:analytics-outline',
        text: 'Organiser la continuité de l’accompagnement, les évaluations et la coordination des professionnels via notre réseau de Stations et le cockpit EZTM, dans le respect des autorisations de chacun.',
      },
      {
        title: 'Accompagnement opérationnel',
        icon: 'material-symbols-light:handshake-outline',
        text: 'Déployer les ressources nécessaires au plus près de vos talents : soins à la carte, missions individuelles, stages, déplacements et renforts ponctuels.',
      },
    ],
    note: 'En complémentarité avec les staffs existants, selon les besoins et les disponibilités.',
  },

  entreprise: {
    title: 'Entreprises',
    promise: 'Le très haut niveau, pour vos équipes.',
    lead: 'Notre staff pluridisciplinaire vient à la rencontre de vos collaborateurs. Une expérience santé & performance adaptée à vos métiers, vos enjeux de prévention, de QVCT et de cohésion.',
    links: [
      { href: '#entreprise-ateliers', label: 'Les 4 ateliers' },
      { href: '#entreprise-parcours', label: 'Le déroulement' },
      { href: '#entreprise-formats', label: 'Les formats' },
      { href: '#performance-food', label: 'Performance Food' },
    ],
    photos: [
      {
        src: '/images/v2/entreprise-gcc.webp',
        alt: 'Photo de groupe des intervenants Objectif Sport lors de la journée GCC Provence.',
        caption: 'L’équipe Objectif Sport — GCC Provence',
      },
      {
        src: '/images/v2/entreprise-atelier.webp',
        alt: 'Matériel et roll-up de l’atelier Mon dos, mon pilier.',
        caption: 'Atelier « Mon dos, mon pilier »',
      },
    ],
    keys: [
      { value: '8 + 1', label: '8 experts du sport professionnel et 1 chef de projet' },
      { value: '4', label: 'Ateliers complémentaires de 45 minutes' },
      { value: '80', label: 'Collaborateurs maximum, répartis en deux sessions' },
    ],
    keysNote:
      'Repères du format Signature, sous réserve de configuration, d’encadrement et de disponibilité du staff. Autres formats possibles.',
    method: [
      { title: 'Comprendre', text: 'Les clés essentielles pour prendre soin de sa santé.' },
      { title: 'Apprendre', text: 'Les méthodes et l’expertise des professionnels du sport.' },
      { title: 'Pratiquer', text: 'Des gestes et routines concrets pour le quotidien.' },
    ],
    workshopsTitle: 'Les 4 ateliers',
    workshopsPromise: 'Quatre ateliers. Une même ambition.',
    workshopsLead:
      'Des groupes restreints, des échanges directs avec les experts, des démonstrations et des mises en pratique accessibles.',
    workshops: [
      {
        title: 'Mon dos, mon pilier.',
        slogan: 'Bien aligné pour tenir la distance.',
        text: 'Mobilité, renforcement, entretien du dos et gestes du quotidien.',
      },
      {
        title: 'Mes appuis, mes fondations.',
        slogan: 'Solide sur mes bases, efficace dans l’action.',
        text: 'Équilibre, stabilité, appuis et mouvements adaptés.',
      },
      {
        title: 'Mon énergie, mon moteur.',
        slogan: 'Le bon carburant pour alimenter la machine.',
        text: 'Activité physique, rythmes, nutrition, hydratation et récupération.',
      },
      {
        title: 'Mon mental, mon équilibre.',
        slogan: 'Garder le cap quand la pression monte.',
        text: 'Attention, gestion de la pression, respiration et relaxation.',
      },
    ],
    journeyTitle: 'Le déroulement',
    journeyPromise: 'De l’événement à l’accompagnement.',
    journeyLead:
      'Une expérience orchestrée par un référent dédié, avant, pendant et après votre événement.',
    journey: [
      {
        title: 'Avant · Préparer',
        text: 'Écoute des besoins métiers, programme, communication interne co-marquée et préparation des participants.',
      },
      {
        title: 'Jour J · Vivre',
        text: 'Accueil, rotations, ateliers pratiques, échanges avec le staff et focus thématiques.',
      },
      {
        title: 'Après · Prolonger',
        text: '7 clés santé, 7 routines pratiques, restitution collective et accompagnement selon le format retenu.',
      },
    ],
    agendaIntro:
      'Deux demi-journées identiques : quatre groupes de dix par session. Jusqu’à 80 collaborateurs, mobilisés une demi-journée chacun.',
    agenda: [
      { morning: '08h00–08h30', afternoon: '14h00–14h30', sequence: 'Accueil et groupes' },
      { morning: '08h30–10h00', afternoon: '14h30–16h00', sequence: 'Ateliers 1 et 2' },
      { morning: '10h00–10h30', afternoon: '16h00–16h30', sequence: 'Pause et focus' },
      { morning: '10h30–12h00', afternoon: '16h30–18h00', sequence: 'Ateliers 3 et 4, restitution' },
      { morning: '12h00–14h00', afternoon: '', sequence: 'Déjeuner sportif en option et focus' },
    ],
    agendaNote:
      'Focus possibles : sport et entreprise, clés santé, sommeil et hydratation. Programme ajusté selon les contraintes du site.',
    formatsTitle: 'Les formats',
    formatsPromise: 'À chaque entreprise, son format.',
    formatsLead: 'Trois façons de découvrir l’expérience Objectif Sport et de la prolonger.',
    formats: [
      {
        title: 'Essentiel',
        meta: '1 demi-journée · Jusqu’à 40 participants',
        items: [
          '4 experts du haut niveau',
          '4 ateliers en rotation',
          'Coordination dédiée',
          'Ressources digitales et synthèse',
        ],
        cta: 'Échanger sur Essentiel',
        featured: false,
      },
      {
        title: 'Signature',
        meta: '1 journée · Jusqu’à 80 participants',
        items: [
          '8 experts et 1 chef de projet',
          '4 ateliers et focus thématiques',
          'Campagne interne co-marquée',
          'Routines et bilan à J+7',
        ],
        cta: 'Construire ma journée',
        featured: true,
      },
      {
        title: 'Accompagnement',
        meta: '12 mois · Suivi par site',
        items: [
          'Une journée Signature',
          'Routines mensuelles',
          '4 temps collectifs à distance',
          '4 bilans collectifs agrégés',
        ],
        cta: 'Construire mon programme',
        featured: false,
      },
    ],
    formatsNote:
      'Conférences, séminaires, entretiens complémentaires, accompagnement de dirigeants et déploiement multi-sites peuvent compléter votre projet. Les éventuels bilans individuels restent confidentiels ; les restitutions à l’entreprise sont collectives, agrégées et anonymisées.',
    foodTitle: 'Performance Food',
    foodPromise: 'L’expérience, jusque dans l’assiette.',
    foodLead:
      'Une restauration en option, conçue avec un traiteur sélectionné dans l’esprit de la santé de performance. Menus adaptés aux participants, préparation et service compris.',
    foodItems: [
      { title: 'Déjeuner équilibré', text: 'Produits de saison, options adaptées.' },
      { title: 'Collations diététiques', text: 'Fruits, encas et alternatives.' },
      { title: 'Hydratation', text: 'Eau nature et eaux infusées.' },
      { title: 'Boissons isotoniques', text: 'Au choix.' },
    ],
    foodCards: [
      {
        title: 'Pause & Hydratation',
        text: 'Collation diététique, eau, boissons infusées et isotoniques au choix.',
      },
      {
        title: 'Kit Performance complet',
        text: 'Déjeuner équilibré, une collation, eau, boissons infusées et isotoniques au choix.',
      },
    ],
  },

  academy: {
    title: 'L’Académie',
    promise: 'Le haut niveau en partage.',
    lead: 'L’expérience du terrain n’a de valeur que si elle est transmise. Nous proposons des formats pédagogiques techniques, concrets et adaptés aux besoins des professionnels et des structures.',
    image: '/images/v2/staff.webp',
    imageAlt: 'Collaboration entre professionnels de santé de performance.',
    items: [
      {
        title: 'Formations professionnelles',
        icon: 'material-symbols-light:menu-book-outline',
        text: 'Approfondir les connaissances et compétences en santé du sport, prévention, évaluation, réathlétisation et coordination du soin.',
      },
      {
        title: 'Workshops & masterclass',
        icon: 'material-symbols-light:co-present-outline',
        text: 'Apprendre par la pratique, partager les méthodes du haut niveau et s’approprier des outils directement mobilisables sur le terrain.',
      },
      {
        title: 'Conférences',
        icon: 'material-symbols-light:record-voice-over-outline',
        text: 'Des interventions thématiques pour sensibiliser, comprendre et ouvrir le dialogue autour de la santé de performance.',
      },
      {
        title: 'Staff days & formations internes',
        icon: 'material-symbols-light:diversity-1-outline',
        text: 'Construire un temps d’apprentissage adapté à vos professionnels, vos pratiques, votre organisation et votre culture de travail.',
      },
    ],
  },

  cockpit: {
    title: 'Notre cockpit',
    promise: 'Tout comprendre. Tout suivre. Mieux décider.',
    lead: 'Le cockpit est le socle digital commun d’Objectif Sport. Il relie la personne accompagnée, son staff, sa Station et les autres professionnels concernés, selon leurs droits d’accès.',
    intro:
      'Du Contrôle Technique aux sessions, des bilans au suivi quotidien, EZTM prolonge le parcours et facilite la coordination des interventions, en Station comme sur le terrain.',
    dashboard: '/images/v2/eztm-dashboard.png',
    dashboardAlt: 'Tableau de bord et organisation du staff dans EZTM sur ordinateur',
    roster: '/images/v2/eztm-roster.png',
    rosterAlt: 'Vue équipe et suivi des sportifs sur EZTM desktop',
    phones: [
      { src: '/images/eztm/iphone-evaluer.png', alt: 'Aperçu EZTM — évaluer' },
      { src: '/images/eztm/iphone-sessions.png', alt: 'Aperçu EZTM — sessions' },
      { src: '/images/eztm/iphone-workout.png', alt: 'Aperçu EZTM — workout' },
    ],
    uses: [
      {
        title: 'Ma santé et ma progression',
        text: 'Bilans, objectifs, programmes, évaluations physiologiques et cognitives, état de forme, récupération, douleurs, charge et rendez-vous.',
      },
      {
        title: 'Mon staff et ma Station',
        text: 'Organiser le parcours, disposer des informations utiles, suivre l’évolution, coordonner les interventions et réévaluer les objectifs.',
      },
      {
        title: 'Le réseau et ses missions',
        text: 'Un outil transversal aux clubs, interventions nomades, entreprises et parcours AC2C, selon les usages définis et les autorisations accordées.',
      },
    ],
    note: 'Les informations individuelles sont accessibles selon les rôles et les autorisations. Les restitutions aux entreprises sont collectives, agrégées et anonymisées.',
  },

  staff: {
    title: 'Nos staffs',
    promise: 'Notre ADN, nous venons du terrain.',
    lead: 'Des professionnels sélectionnés pour leur expertise, leur expérience du sport de haut niveau et leur capacité à travailler ensemble.',
    text: 'Chaque mission mobilise les profils adaptés à la situation, en privilégiant la complémentarité, la coordination et le respect du champ de compétence de chacun.',
    founder: 'Pierre Vespignani · Fondateur, kinésithérapeute du sport',
    image: '/images/v2/staff.webp',
    imageAlt: 'Collaboration entre professionnels de santé de performance.',
    roles: [
      'Médecine et kinésithérapie du sport',
      'Préparation physique et réathlétisation',
      'Prévention, mouvement et récupération',
      'Nutrition et hygiène de vie',
      'Mental et accompagnement',
      'Coordination et expertise organisationnelle',
    ],
  },

  contact: {
    title: 'Nous contacter',
    promise: 'Construisons votre projet.',
    lead: 'Un Contrôle Technique, une session en Station, un projet de clinique partenaire, une mission de staff, une journée d’entreprise ou une formation : échangeons sur vos besoins.',
    email: 'contact@objsport.fr',
  },
} as const
