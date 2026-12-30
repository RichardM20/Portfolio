import { useCallback, useState } from "react";
import type { Project } from "@/lib/types";
import { fetchProjects } from "@/services/portfolio";

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);

  const loadProjects = useCallback(async () => {
    setIsLoading(true);
    setError(false);
    try {
      setProjects(await fetchProjects());
    } catch {
      setError(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { projects, isLoading, error, loadProjects };
}
