import type { PersonalInfo, SocialLinks, Stats } from '@/lib/types';
import { FirebaseServices } from '@/services/firebase';
import { useEffect, useState } from 'react';

interface ProfileState {
  personalInfo: PersonalInfo | null;
  socialLinks: SocialLinks | null;
  stats: Stats | null;
  loading: boolean;
  error: string | null;
}

export function useProfile() {
  const [profile, setProfile] = useState<ProfileState>({
    personalInfo: null,
    socialLinks: null,
    stats: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    let active = true;
    Promise.all([
      FirebaseServices.getProfile(),
      FirebaseServices.getSocialLinks(),
      FirebaseServices.getStats(),
    ]).then(([personalInfo, socialLinks, stats]) => {
      if (active) setProfile({ personalInfo, socialLinks, stats, loading: false, error: null });
    }).catch(cause => {
      const error = cause instanceof Error ? cause.message : 'Error al cargar el perfil';
      if (active) setProfile(previous => ({ ...previous, loading: false, error }));
    });
    return () => { active = false; };
  }, []);

  return profile;
}
