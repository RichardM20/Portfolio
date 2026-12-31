import { useEffect, useState } from "react";
import type { Profile } from "@/lib/types";
import { fetchProfile } from "@/services/portfolio";

export function useProfile() {
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    let active = true;
    fetchProfile()
      .then((data) => {
        if (active) setProfile(data);
      })
      .catch((cause) => console.error("Error al cargar el perfil:", cause));
    return () => {
      active = false;
    };
  }, []);

  return profile;
}
