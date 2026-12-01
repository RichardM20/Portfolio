import { useCallback, useState } from "react";
import type { Project } from "../lib/types";
import { FirebaseServices } from "../services/firebase";

export function useFetch() {
  const [projectsData, setProjectsData] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const getAllProjects = useCallback(async () => {
    setIsLoading(true);
    setError("");
    try {
      setProjectsData(await FirebaseServices.getAllProjects());
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Error fetching projects");
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { projectsData, isLoading, error, getAllProjects };
}
