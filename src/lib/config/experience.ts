import type { Language } from "@/lib/types";

interface ExperienceText {
  role: string;
  period: string;
  highlights: string[];
}

export interface Experience extends Record<Language, ExperienceText> {
  id: string;
  company: string;
  kind: "web" | "mobile" | "fullstack";
  tech: string[];
  projectIds: string[];
  current?: boolean;
}

export const experiences: Experience[] = [
  {
    id: "betterfly-2026",
    projectIds: ["16", "1"],
    company: "Betterfly",
    kind: "web",
    tech: ["React", "TypeScript", "Statsig", "GTM"],
    current: true,
    es: {
      role: "Desarrollador Front-End",
      period: "Jun 2026 – Actualidad",
      highlights: [
        "Desarrollo funcionalidades, migraciones y rediseños en React y TypeScript para Clients Portal (B2B de beneficios).",
        "Implementé permisos granulares por usuario, la baja de dependientes y el ciclo de bajas temporales sobre la API v2, con feature flags (Statsig) y analítica en GTM.",
        "Construí gran parte del rediseño de Colectivos de Retribución Flexible y corregí condiciones de carrera.",
        "Participé desde las etapas iniciales de Brokers Portal (corredores de seguros en EE. UU.): decisiones de arquitectura y producto, flujos de prospectos y clientes, y cotización dinámica por censo de edades con exportación a PDF.",
      ],
    },
    en: {
      role: "Frontend Developer",
      period: "Jun 2026 – Present",
      highlights: [
        "Build features, migrations and redesigns in React and TypeScript for Clients Portal, Betterfly's B2B benefits platform.",
        "Implemented granular per-user permissions, the dependents cancellation flow and the temporary leave lifecycle on API v2, released behind Statsig feature flags with GTM analytics.",
        "Built much of the Flexible Compensation collectives redesign (configurable table, per-collective tabs) and fixed race conditions.",
        "Contributed to Brokers Portal (US insurance brokers) from its early stages: architecture and product decisions, prospect and client flows, and dynamic quoting with age-census pricing and PDF export.",
      ],
    },
  },
  {
    id: "pepiln-2025",
    projectIds: ["0"],
    company: "Pepiln",
    kind: "fullstack",
    tech: [
      "Flutter",
      "Riverpod",
      "AWS Lambda",
      "AWS S3",
      "PostgreSQL",
      "Amazon Aurora",
    ],
    es: {
      role: "Desarrollador Full Stack",
      period: "Jul 2025 – May 2026",
      highlights: [
        "Desarrollé módulos web y móviles en Flutter con estado global en Riverpod y una arquitectura limpia y escalable.",
        "Construí APIs REST en AWS Lambda, configuré AWS S3 y modelé datos en PostgreSQL y Amazon Aurora.",
      ],
    },
    en: {
      role: "Full-Stack Developer",
      period: "Jul 2025 – May 2026",
      highlights: [
        "Built web and mobile modules in Flutter with Riverpod global state management and a clean, scalable architecture.",
        "Built REST APIs on AWS Lambda, set up AWS S3 storage and modeled data in PostgreSQL and Amazon Aurora.",
      ],
    },
  },
  {
    id: "betterfly-2024-react",
    projectIds: ["1"],
    company: "Betterfly",
    kind: "web",
    tech: ["React", "TypeScript", "Jest", "React Testing Library"],
    es: {
      role: "Desarrollador Front-End (React)",
      period: "Ago 2024 – Abr 2025",
      highlights: [
        "Desarrollé componentes del design system en React y TypeScript, accesibles y probados con Jest y React Testing Library.",
      ],
    },
    en: {
      role: "Frontend Developer (React)",
      period: "Aug 2024 – Apr 2025",
      highlights: [
        "Built responsive, accessible design-system components in React and TypeScript, tested with Jest and React Testing Library.",
      ],
    },
  },
  {
    id: "betterfly-2024-flutter",
    projectIds: ["2"],
    company: "Betterfly",
    kind: "mobile",
    tech: ["Flutter", "Atomic Design", "flutter_test", "Mockito"],
    es: {
      role: "Desarrollador Flutter",
      period: "May 2024 – Sep 2024",
      highlights: [
        "Desarrollé componentes del design system en Flutter con Atomic Design, pruebas unitarias e integradas (flutter_test, Mockito).",
      ],
    },
    en: {
      role: "Flutter Developer",
      period: "May 2024 – Sep 2024",
      highlights: [
        "Built Flutter design-system components with Atomic Design, unit and integration tests (flutter_test, Mockito) and docs.",
      ],
    },
  },
  {
    id: "goodcommerce-2022",
    projectIds: ["4"],
    company: "GoodCommerce (Freelance)",
    kind: "mobile",
    tech: ["Flutter", "GetX", "GraphQL", "Firebase Auth", "Sentry"],
    es: {
      role: "Desarrollador Flutter",
      period: "Jun 2022 – Jun 2024",
      highlights: [
        "Lideré el desarrollo completo de una app de comercio en Flutter (MVC, GetX, GraphQL) en Google Play y App Store.",
        "Integré Firebase Auth (OTP), notificaciones push, Sentry y Smartlook; gestioné la firma de la app y el cumplimiento en tiendas.",
      ],
    },
    en: {
      role: "Flutter Developer",
      period: "Jun 2022 – Jun 2024",
      highlights: [
        "Led end-to-end development of a Flutter commerce app (MVC, GetX, GraphQL) on Google Play and the App Store.",
        "Integrated Firebase Auth (OTP), push notifications, Sentry and Smartlook; owned app signing and store compliance.",
      ],
    },
  },
  {
    id: "betterfly-2023",
    projectIds: ["3"],
    company: "Betterfly",
    kind: "mobile",
    tech: ["Clean Architecture", "BLoC", "GoRouter", "Landbot"],
    es: {
      role: "Desarrollador Flutter",
      period: "Feb 2023 – Abr 2023",
      highlights: [
        "Desarrollé un módulo de siniestros web/móvil (Clean Architecture, BLoC, GoRouter) y un chatbot de WhatsApp en Landbot.",
      ],
    },
    en: {
      role: "Flutter Developer",
      period: "Feb 2023 – Apr 2023",
      highlights: [
        "Built a web/mobile claims module (Clean Architecture, BLoC, GoRouter) and a multilingual Landbot WhatsApp chatbot.",
      ],
    },
  },
  {
    id: "at-design-2021",
    projectIds: ["5"],
    company: "A&T Design",
    kind: "mobile",
    tech: ["Flutter", "Firebase"],
    es: {
      role: "Desarrollador Flutter",
      period: "Nov 2021 – May 2022",
      highlights: [
        "Actualicé apps de e-commerce a Flutter actual, mejoré filtros y navegación, e integré notificaciones push con Firebase.",
      ],
    },
    en: {
      role: "Flutter Developer",
      period: "Nov 2021 – May 2022",
      highlights: [
        "Updated legacy e-commerce apps to current Flutter, improved search filters and navigation, added Firebase push notifications.",
      ],
    },
  },
];
