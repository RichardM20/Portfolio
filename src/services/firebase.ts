import type { PersonalInfo, Project, SocialLinks, Stats } from "../lib/types";

export class FirebaseServices {
  static getAllProjects = async (): Promise<Project[]> => {
    const response = await fetch("/.netlify/functions/project-catalog");
    if (!response.ok) throw new Error("Error al obtener los proyectos");
    return response.json();
  };

  static getProfile = async (): Promise<PersonalInfo> => {
    const response = await fetch(
      "https://react-portfolioweb-default-rtdb.firebaseio.com/profile.json"
    );

    if (!response.ok) {
      throw new Error("Error al obtener los datos del perfil");
    }

    const data = await response.json();

    return {
      name: data.name,
      title: data.stats.title,
      email: data.email,
      phone: data.phone.toString(),
      location: data.location,
      experience: data.experience,
      profileImage: data.photo,
      cvUrl: data.cv_es,
      cvEnUrl: data.cv,
    };
  };

  static getSocialLinks = async (): Promise<SocialLinks> => {
    const response = await fetch(
      "https://react-portfolioweb-default-rtdb.firebaseio.com/profile/social_links.json"
    );

    if (!response.ok) {
      throw new Error("Error al obtener los enlaces sociales");
    }

    const data = await response.json();

    return {
      linkedin: data.linkedin,
      github: data.github,
      whatsapp: data.whatsapp,
      portfolio: data.portfolio,
    };
  };

  static getStats = async (): Promise<Stats> => {
    const response = await fetch(
      "https://react-portfolioweb-default-rtdb.firebaseio.com/profile/stats.json"
    );

    if (!response.ok) {
      throw new Error("Error al obtener las estadísticas");
    }

    const data = await response.json();

    return {
      experience: data.experience,
      projects: data.projects,
      technologies: data.technologies,
    };
  };
}
