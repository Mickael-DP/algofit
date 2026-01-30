// utils/configs.ts
import type { ConfigEntrainement, Niveau, Objectif } from "../types";

export const configurationsEntrainement: Record<
  Niveau,
  Record<Objectif, ConfigEntrainement>
> = {
  debutant: {
    muscle: {
      series: "3",
      reps: "10-12",
      repos: "60-90s",
      exercicesParSeance: 4,
    },
    force: { series: "3-4", reps: "6-8", repos: "2min", exercicesParSeance: 4 },
    perte: { series: "3", reps: "12-15", repos: "45s", exercicesParSeance: 5 },
  },
  intermediaire: {
    muscle: {
      series: "3-4",
      reps: "8-12",
      repos: "60-90s",
      exercicesParSeance: 5,
    },
    force: {
      series: "4-5",
      reps: "5-6",
      repos: "2-3min",
      exercicesParSeance: 5,
    },
    perte: {
      series: "3-4",
      reps: "12-15",
      repos: "45-60s",
      exercicesParSeance: 6,
    },
  },
  avance: {
    muscle: {
      series: "4-5",
      reps: "8-12",
      repos: "60-90s",
      exercicesParSeance: 6,
    },
    force: {
      series: "5-6",
      reps: "3-5",
      repos: "3-4min",
      exercicesParSeance: 5,
    },
    perte: {
      series: "4",
      reps: "15-20",
      repos: "30-45s",
      exercicesParSeance: 6,
    },
  },
};
