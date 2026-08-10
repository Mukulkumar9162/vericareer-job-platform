import { useMemo } from "react";
import { useApp } from "../context/AppContext";
export function useJobs(query = "", filters = {}) {
  const { jobs } = useApp();
  return useMemo(
    () =>
      jobs.filter(
        (j) =>
          (!query ||
            `${j.title} ${j.company} ${j.location} ${j.skills.join(" ")}`
              .toLowerCase()
              .includes(query.toLowerCase())) &&
          (!filters.category || j.category === filters.category) &&
          (!filters.mode || j.workMode === filters.mode)
      ),
    [jobs, query, filters]
  );
}
