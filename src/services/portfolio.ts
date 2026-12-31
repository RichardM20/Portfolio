import type { Profile, Project } from "@/lib/types";

const PROFILE_URL =
  "https://react-portfolioweb-default-rtdb.firebaseio.com/profile.json";
const CATALOG_URL = "/.netlify/functions/project-catalog";

export async function fetchProjects(): Promise<Project[]> {
  const response = await fetch(CATALOG_URL);
  if (!response.ok) throw new Error("Error al obtener los proyectos");
  return response.json();
}

export async function fetchProfile(): Promise<Profile> {
  const response = await fetch(PROFILE_URL);
  if (!response.ok) throw new Error("Error al obtener los datos del perfil");
  const data = await response.json();
  return {
    personalInfo: {
      name: data?.name,
      experience: data?.experience || data?.stats?.experience,
      profileImage: data?.photo,
      cvUrl: data?.cv_es,
      cvEnUrl: data?.cv,
    },
    socialLinks: {
      linkedin: data?.social_links?.linkedin,
      github: data?.social_links?.github,
      whatsapp: data?.social_links?.whatsapp,
    },
  };
}
