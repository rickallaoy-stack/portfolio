export const BASE_PATH =
  process.env.NODE_ENV === "production" ? "/portfolio" : "";

export interface FeaturedProject {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  badge: string;
  category: string;
  summary: string;
  highlights: string[];
  stack: string[];
  repoUrl: string;
  demoUrl?: string;
  secondaryUrl?: { label: string; href: string };
  icon: string;
  accent: "emerald" | "amber" | "sky";
  interactive3D?: boolean;
}

export interface OtherProject {
  title: string;
  year: string;
  domain: string;
  description: string;
  stack: string[];
  repoUrl?: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  description: string;
  items: {
    name: string;
    level: "Intermédiaire à avancé" | "Intermédiaire" | "Notions" | "Outil quotidien";
    detail: string;
  }[];
}

export interface TimelineItem {
  period: string;
  title: string;
  org: string;
  type: "distinction" | "engagement" | "formation";
  description: string;
  link?: { label: string; href: string };
}

export const PROFILE = {
  fullName: "Michel-Alberich Yao N'ZUE KOUAKOU",
  shortName: "Michel-Alberich N'Zue",
  handle: "rickallaoy-stack",
  role: "Développement Mobile & Web · Réseaux, Infrastructures IT & IA",
  school: "Licence 3 SRIT · ESATIC, Abidjan",
  location: "Abidjan, Côte d'Ivoire",
  availability: "Recherche un stage de 3 mois minimum · Mars–Avril 2027",
  bio: "Étudiant en 3e année de Licence Systèmes, Réseaux Informatiques & Télécommunications (SRIT) à l'ESATIC. Je construis des outils ancrés dans la réalité ivoirienne : mobilité urbaine à Abidjan, cadastre minier hors-ligne, apprentissage du baoulé par l'IA et expériences 3D temps réel. Côté infrastructure, j'aime comprendre pourquoi un réseau fonctionne avant de le configurer — du routage Cisco à la supervision Centreon.",
  email: "nzuemichel01@gmail.com",
  phoneDisplay: "+225 01 43 56 10 36",
  phoneHref: "tel:+2250143561036",
  githubUrl: "https://github.com/rickallaoy-stack",
  clubUrl: "https://clubinfo-esatic.com",
  languages: [
    { name: "Français", level: "Courant" },
    { name: "Anglais", level: "B1" },
  ],
} as const;

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "study-buddy-3d",
    title: "Study Buddy 3D",
    subtitle: "Atelier d'étude interactif propulsé par Flutter Scene (WebGL2 & Flutter GPU)",
    year: "2026",
    badge: "Démo 3D interactive intégrée",
    category: "3D Temps Réel · Flutter",
    summary:
      "Application Pomodoro, gestion d'objectifs et ambiances sonores synthétisées en Dart, entièrement refondue autour d'un diorama 3D temps réel interactif avec la chouette articulée « Athena ».",
    highlights: [
      "Shader PBR GLSL custom (focus_orb.fmat) synchronisé avec la progression du timer Pomodoro",
      "Écran de laptop 3D vivant (WidgetComponent) cliquable directement dans la scène 3D",
      "Optimisations moteur : batching statique (~50 nœuds → ~8 draw calls) et instancing GPU",
      "60 FPS validés sur Samsung Galaxy A15 (Mali-G57) et Windows Desktop via 3 paliers Lite / Standard / Pro",
    ],
    stack: ["Flutter", "Dart", "Flutter Scene", "GLSL / PBR", "WebGL2", "Riverpod"],
    repoUrl: "https://github.com/rickallaoy-stack/study-buddy-3d",
    demoUrl: "https://rickallaoy-stack.github.io/study-buddy-3d/",
    icon: `${BASE_PATH}/images/study-buddy-icon.png`,
    accent: "amber",
    interactive3D: true,
  },
  {
    id: "transitci",
    title: "TransitCI",
    subtitle: "Mobilité urbaine multimodale à Abidjan avec cartographie 3D et assistant IA",
    year: "2026",
    badge: "Lauréat Vibeathon 2026",
    category: "Mobile · Cartographie · IA",
    summary:
      "Application conçue en équipe pour comparer, planifier et suivre les trajets multimodaux à Abidjan (SOTRA, Gbaka, Woro-Woro, marche à pied) avec guidage temps réel et assistant conversationnel TransitBot.",
    highlights: [
      "Cartographie MapLibre GL : bâtiments 3D, couches GeoJSON natives et badges Canvas 2x/3x",
      "3 ambiances automatiques calées sur l'heure UTC d'Abidjan (Jour, Crépuscule, Nuit)",
      "Assistant IA TransitBot propulsé par Google Gemini via proxy sécurisé Supabase",
      "Espaces Passager & Chauffeur sécurisés par RLS PostgreSQL + cache hors-ligne Hive",
    ],
    stack: ["Flutter", "Supabase", "MapLibre 3D", "GTFS", "IA Gemini", "Hive"],
    repoUrl: "https://github.com/rickallaoy-stack/transitci",
    demoUrl: "https://transitci.vercel.app",
    icon: `${BASE_PATH}/images/transitci-logo.png`,
    accent: "emerald",
  },
  {
    id: "dev-mobile-esatic",
    title: "Section Dev Mobile · ESATIC",
    subtitle: "Vitrine interactive du Club Informatique de l'ESATIC (Abidjan)",
    year: "2026",
    badge: "Vice-Président · Club Info ESATIC",
    category: "Web Full-Stack · TypeScript",
    summary:
      "Site vitrine et plateforme interactive dédiée aux applications, cours et ateliers de la section Développement Mobile de l'ESATIC, pensé pour partager les démos web Flutter et animer la communauté étudiante.",
    highlights: [
      "Architecture SSR moderne React 19, TypeScript, TanStack Start, Vite et Nitro (Vercel)",
      "Mascotte vectorielle « Widja » animée au Canvas qui réagit au mode nuit → jour et au pointeur",
      "Atelier interactif Flutter Layout Lab (simulation Column/Row en direct) et quiz intégrés",
      "Sécurité serveur : rate limiting HMAC-SHA256 par IP, migrations SQL et politiques RLS Supabase",
    ],
    stack: ["TypeScript", "React 19", "Vite", "Tailwind CSS 4", "PostgreSQL", "Vercel"],
    repoUrl: "https://github.com/rickallaoy-stack/dev-mobile-esatic",
    secondaryUrl: { label: "Site du Club", href: "https://clubinfo-esatic.com" },
    icon: `${BASE_PATH}/images/esatic-devmobile-icon.svg`,
    accent: "sky",
  },
];

export const OTHER_PROJECTS: OtherProject[] = [
  {
    title: "GEODEX — Cadastre minier & anti-fraude",
    year: "2026",
    domain: "Hackathon SIREXE · Full-Stack & IoT",
    description:
      "Application Flutter offline-first (Web, Android, Windows borne kiosk) et contribution backend Express/PostGIS avec chaîne d'intégrité SHA-256 et alertes géospatiales hors-zone.",
    stack: ["Flutter", "Node.js / Express", "PostgreSQL / PostGIS", "IoT"],
    repoUrl: "https://github.com/rickallaoy-stack/geodex_frontend",
  },
  {
    title: "Beflêmi Kouadio — Apprentissage du baoulé par l'IA",
    year: "2025",
    domain: "IA & Langues locales",
    description:
      "Traducteur français–baoulé, dictionnaire (460+ entrées), leçons et quiz en Flutter, couplé au fine-tuning local de Qwen2.5-7B (LoRA 4 bits, Unsloth) exporté en GGUF pour Ollama.",
    stack: ["Flutter", "Dart", "Qwen2.5-7B (LoRA)", "Unsloth", "Ollama"],
  },
  {
    title: "IzyCo — Sensibilisation environnementale",
    year: "2025",
    domain: "Mobile & IA",
    description:
      "Application mobile développée en équipe intégrant le chatbot IzyBot, des quiz interactifs, des mini-jeux et des recommandations éco-responsables.",
    stack: ["Flutter", "IA", "UX Mobile"],
  },
  {
    title: "Réseaux & Infrastructures IT (ESATIC)",
    year: "2024 – 2026",
    domain: "Systèmes, Réseaux & Supervision",
    description:
      "Architecture réseau cybercafé (Cisco ISR 4321 : DHCP, NAT, routage statique, ACL), infrastructure VDI (8 PC, 2 serveurs), DHCP Relay multi-réseaux et supervision Centreon sur Debian 13.",
    stack: ["Cisco ISR", "DHCP / NAT / ACL", "VDI", "Debian 13", "Centreon"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "dev",
    label: "Mobile & Web",
    description: "Applications multiplateformes fluides, interfaces réactives et rendu 3D temps réel.",
    items: [
      {
        name: "Flutter / Dart",
        level: "Intermédiaire à avancé",
        detail: "Mobile, Web, Windows Desktop, Riverpod, GoRouter, Flutter Scene 3D, offline-first.",
      },
      {
        name: "TypeScript / React / Next.js",
        level: "Intermédiaire",
        detail: "App Router, Vite, Tailwind CSS, Canvas interactif et déploiement Vercel.",
      },
      {
        name: "HTML / CSS / JavaScript",
        level: "Notions",
        detail: "Intégration responsive, animations CSS et scripts Node.js.",
      },
      {
        name: "Node.js / Express",
        level: "Notions",
        detail: "APIs REST, JWT, intégration PostgreSQL/PostGIS et webhooks.",
      },
    ],
  },
  {
    id: "data-ai",
    label: "Data, Backend & IA",
    description: "Bases géospatiales, temps réel sécurisé et modèles IA locaux ou cloud.",
    items: [
      {
        name: "Supabase",
        level: "Intermédiaire à avancé",
        detail: "Auth, PostgreSQL, Realtime, Edge Functions et Row Level Security (RLS).",
      },
      {
        name: "Python (POO)",
        level: "Intermédiaire à avancé",
        detail: "Algorithmique, scripts de simulation IoT et pipelines d'entraînement IA.",
      },
      {
        name: "PostgreSQL / PostGIS",
        level: "Intermédiaire",
        detail: "Modélisation relationnelle, triggers d'intégrité et requêtes géospatiales.",
      },
      {
        name: "IA (Gemini, LoRA, RAG, Ollama)",
        level: "Notions",
        detail: "Assistants conversationnels, fine-tuning Qwen2.5-7B (Unsloth) et export GGUF.",
      },
    ],
  },
  {
    id: "infra",
    label: "Réseaux & Systèmes",
    description: "Comprendre le fonctionnement bas niveau avant de configurer et superviser.",
    items: [
      {
        name: "Réseaux Cisco",
        level: "Intermédiaire à avancé",
        detail: "Adressage IP, VLSM, routage statique, DHCP & DHCP Relay, NAT et ACL.",
      },
      {
        name: "Linux / Bash",
        level: "Notions",
        detail: "Administration Debian 13 en VM, automatisation shell et déploiement de services.",
      },
      {
        name: "Supervision Centreon",
        level: "Notions",
        detail: "Installation sur Debian 13, supervision d'hôtes et gestion d'alertes.",
      },
      {
        name: "C / C++ & Fondamentaux",
        level: "Notions",
        detail: "Structures de données, graphes, théorie des automates et transmission.",
      },
    ],
  },
  {
    id: "tools",
    label: "Outils & Workflow",
    description: "Environnement de développement, maquettage, simulation réseau et déploiement.",
    items: [
      { name: "Git & GitHub", level: "Outil quotidien", detail: "Workflow branches, revues, CI GitHub Actions et Pages." },
      { name: "VS Code & Android Studio", level: "Outil quotidien", detail: "Debug multiplateforme, profilage GPU et émulateurs." },
      { name: "Figma", level: "Outil quotidien", detail: "Conception d'interfaces mobiles, design systems et prototypes." },
      { name: "Packet Tracer & VirtualBox", level: "Outil quotidien", detail: "Maquettes réseau Cisco, topologies VDI et VMs Linux." },
    ],
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    period: "2026",
    title: "Lauréat — Vibeathon 2026 (TransitCI)",
    org: "Hackathon · Mobilité urbaine & IA",
    type: "distinction",
    description:
      "Application de mobilité urbaine pour Abidjan avec assistant IA TransitBot, conçue et présentée en équipe devant un jury.",
    link: { label: "Voir TransitCI", href: "https://transitci.vercel.app" },
  },
  {
    period: "2025 – 2026",
    title: "Vice-Président — Section Développement Mobile",
    org: "Club Informatique de l'ESATIC",
    type: "engagement",
    description:
      "Encadrement des membres, développement de la plateforme Flutter/Supabase du club et création de la vitrine web de la section.",
    link: { label: "clubinfo-esatic.com", href: "https://clubinfo-esatic.com" },
  },
  {
    period: "Nov. 2025",
    title: "1er Prix — Hackathon Scolaire (Tampay)",
    org: "ESATIC · Développement en équipe",
    type: "distinction",
    description:
      "Conception et développement rapide en équipe d'une solution de paiement mobile récompensée par le 1er prix.",
  },
  {
    period: "2024 – Aujourd'hui",
    title: "Licence SRIT (3e année en cours)",
    org: "École Supérieure Africaine des TIC (ESATIC) · Abidjan",
    type: "formation",
    description:
      "Cycle préparatoire intégré SRIT 1 & 2 validé, SRIT 3 en cours. Réseaux informatiques (VLSM, routage), transmission, structures de données en C, Python (POO), graphes et automatique.",
  },
  {
    period: "2023 – 2024",
    title: "Baccalauréat — Série C",
    org: "Côte d'Ivoire",
    type: "formation",
    description: "Formation scientifique orientée mathématiques et sciences physiques.",
  },
];
