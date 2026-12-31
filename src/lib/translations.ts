import type { Language } from "@/lib/types";

export const translations = {
  es: {
    nav: { experience: "Experiencia", projects: "Proyectos", about: "Sobre mí", contact: "Contacto", home: "Inicio", menu: "Menú", skip: "Saltar al contenido", light: "Usar tema claro", dark: "Usar tema oscuro" },
    hero: {
      role: "Desarrollador de software", focus: "Flutter y full stack",
      description: "Construyo aplicaciones móviles con Flutter y productos web con React, desde la interfaz hasta la API.",
      projects: "Ver proyectos", downloadCV: "Descargar CV", location: "Colombia",
    },
    projects: {
      title: "Proyectos", business: "Profesionales", personal: "Personales",
      case: "Ver caso", demo: "Visitar sitio", code: "Ver código", close: "Cerrar caso", previous: "Anterior", next: "Siguiente",
      details: "Mi contribución", tech: "Tecnologías", loading: "Cargando proyectos…",
      retry: "Reintentar", error: "No se pudo cargar el catálogo.", empty: "Aún no hay proyectos en esta categoría.",
      portal: "Portal de clientes", azaSummary: "Desarrollé módulos web y móviles en Flutter e integré sus interfaces con APIs REST en AWS Lambda.",
      portalSummary: "Construí componentes reutilizables en React para el portal de Betterfly y cubrí sus flujos con pruebas en Jest.",
    },
    experience: { title: "Experiencia", years: "años de experiencia", more: "Ver más", less: "Ver menos" },
    openSource: { title: "Open source en pub.dev", copy: "Copiar", copied: "Copiado" },
    about: { title: "Sobre mí", lead: "Trabajo entre el desarrollo móvil y la web.", bio: "Soy desarrollador de software en Colombia. He creado aplicaciones de comercio electrónico, portales de clientes y herramientas de gestión empresarial. Me interesan las interfaces reutilizables y las pruebas que permiten mantenerlas a medida que crecen.", offDuty: "Fuera del código", hobbies: "Me gusta viajar en mi moto, jugar videojuegos, tocar música y, de vez en cuando, leer un libro.", stack: "Herramientas de trabajo", mobile: "Móvil", web: "Web", backend: "Backend y datos", tools: "Diseño y entrega" },
    contact: { lead: "¿Tienes una oportunidad en desarrollo móvil o web?", email: "Enviar correo", back: "Volver al inicio" },
  },
  en: {
    nav: { experience: "Experience", projects: "Projects", about: "About", contact: "Contact", home: "Home", menu: "Menu", skip: "Skip to content", light: "Use light theme", dark: "Use dark theme" },
    hero: {
      role: "Software developer", focus: "Flutter & full stack",
      description: "I build mobile apps with Flutter and web products with React, from the interface to the API.",
      projects: "View projects", downloadCV: "Download CV", location: "Colombia",
    },
    projects: {
      title: "Projects", business: "Professional", personal: "Personal",
      case: "View case", demo: "Visit site", code: "View code", close: "Close case", previous: "Previous", next: "Next",
      details: "My contribution", tech: "Technologies", loading: "Loading projects…",
      retry: "Try again", error: "The project catalog could not be loaded.", empty: "There are no projects in this category yet.",
      portal: "Client portal", azaSummary: "I built web and mobile modules in Flutter and connected their interfaces to REST APIs running on AWS Lambda.",
      portalSummary: "I built reusable React components for Betterfly’s client portal and tested its flows with Jest.",
    },
    experience: { title: "Experience", years: "years of experience", more: "See more", less: "See less" },
    openSource: { title: "Open source on pub.dev", copy: "Copy", copied: "Copied" },
    about: { title: "About me", lead: "I work across mobile and web development.", bio: "I’m a software developer based in Colombia. I’ve built e-commerce apps, client portals and business management tools. I enjoy building reusable interfaces and writing the tests that keep them dependable as they grow.", offDuty: "Away from the code", hobbies: "I like travelling on my motorcycle, playing video games, making music and, every now and then, reading a book.", stack: "Tools I work with", mobile: "Mobile", web: "Web", backend: "Backend & data", tools: "Design & delivery" },
    contact: { lead: "Have a mobile or web development opportunity?", email: "Send an email", back: "Back to top" },
  },
} satisfies Record<Language, unknown>;
