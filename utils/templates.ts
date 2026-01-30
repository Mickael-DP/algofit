// utils/templates.ts
import type {
  ConfigEntrainement,
  ExercicesParGroupe,
  Jours,
  Niveau,
  Seance,
} from "../types";

export const creerProgramme3Jours = (
  exercices: ExercicesParGroupe,
  config: ConfigEntrainement,
): Seance[] => {
  return [
    {
      jour: "Jour 1 - Push (Pectoraux, Épaules, Triceps)",
      exercices: [
        { nom: exercices.pectoraux[0], ...config },
        { nom: exercices.pectoraux[1], ...config },
        { nom: exercices.epaules[0], ...config },
        { nom: exercices.epaules[1], ...config },
        ...(config.exercicesParSeance >= 5
          ? [{ nom: exercices.triceps[0], ...config }]
          : []),
        ...(config.exercicesParSeance >= 6
          ? [{ nom: exercices.triceps[1], ...config }]
          : []),
      ],
    },
    {
      jour: "Jour 2 - Pull (Dos, Biceps)",
      exercices: [
        { nom: exercices.dos[0], ...config },
        { nom: exercices.dos[1], ...config },
        { nom: exercices.dos[2], ...config },
        { nom: exercices.biceps[0], ...config },
        ...(config.exercicesParSeance >= 5
          ? [{ nom: exercices.biceps[1], ...config }]
          : []),
        ...(config.exercicesParSeance >= 6
          ? [{ nom: exercices.dos[3], ...config }]
          : []),
      ],
    },
    {
      jour: "Jour 3 - Legs (Jambes)",
      exercices: [
        { nom: exercices.jambes[0], ...config },
        { nom: exercices.jambes[1], ...config },
        { nom: exercices.jambes[2], ...config },
        { nom: exercices.jambes[4], ...config },
        ...(config.exercicesParSeance >= 5
          ? [{ nom: exercices.jambes[3], ...config }]
          : []),
      ],
    },
  ];
};

export const creerProgramme4Jours = (
  exercices: ExercicesParGroupe,
  config: ConfigEntrainement,
): Seance[] => {
  return [
    {
      jour: "Jour 1 - Pectoraux & Triceps",
      exercices: [
        { nom: exercices.pectoraux[0], ...config },
        { nom: exercices.pectoraux[1], ...config },
        { nom: exercices.pectoraux[2], ...config },
        { nom: exercices.triceps[0], ...config },
        ...(config.exercicesParSeance >= 5
          ? [{ nom: exercices.triceps[1], ...config }]
          : []),
        ...(config.exercicesParSeance >= 6
          ? [{ nom: exercices.pectoraux[3], ...config }]
          : []),
      ],
    },
    {
      jour: "Jour 2 - Dos & Biceps",
      exercices: [
        { nom: exercices.dos[0], ...config },
        { nom: exercices.dos[1], ...config },
        { nom: exercices.dos[2], ...config },
        { nom: exercices.biceps[0], ...config },
        ...(config.exercicesParSeance >= 5
          ? [{ nom: exercices.biceps[1], ...config }]
          : []),
        ...(config.exercicesParSeance >= 6
          ? [{ nom: exercices.dos[3], ...config }]
          : []),
      ],
    },
    {
      jour: "Jour 3 - Jambes",
      exercices: [
        { nom: exercices.jambes[0], ...config },
        { nom: exercices.jambes[1], ...config },
        { nom: exercices.jambes[2], ...config },
        { nom: exercices.jambes[4], ...config },
        ...(config.exercicesParSeance >= 5
          ? [{ nom: exercices.jambes[3], ...config }]
          : []),
      ],
    },
    {
      jour: "Jour 4 - Épaules",
      exercices: [
        { nom: exercices.epaules[0], ...config },
        { nom: exercices.epaules[1], ...config },
        { nom: exercices.epaules[2], ...config },
        { nom: exercices.epaules[3], ...config },
        ...(config.exercicesParSeance >= 5
          ? [{ nom: exercices.triceps[2], ...config }]
          : []),
      ],
    },
  ];
};

export const creerProgramme5Ou6Jours = (
  exercices: ExercicesParGroupe,
  config: ConfigEntrainement,
  jours: Jours,
  niveau: Niveau,
): Seance[] => {
  const programme: Seance[] = [
    {
      jour: "Jour 1 - Pectoraux",
      exercices: [
        { nom: exercices.pectoraux[0], ...config },
        { nom: exercices.pectoraux[1], ...config },
        { nom: exercices.pectoraux[2], ...config },
        { nom: exercices.pectoraux[3], ...config },
        ...(config.exercicesParSeance >= 5
          ? [{ nom: exercices.triceps[0], ...config }]
          : []),
      ],
    },
    {
      jour: "Jour 2 - Dos",
      exercices: [
        { nom: exercices.dos[0], ...config },
        { nom: exercices.dos[1], ...config },
        { nom: exercices.dos[2], ...config },
        { nom: exercices.dos[3], ...config },
        ...(config.exercicesParSeance >= 5
          ? [{ nom: exercices.biceps[0], ...config }]
          : []),
      ],
    },
    {
      jour: "Jour 3 - Jambes",
      exercices: [
        { nom: exercices.jambes[0], ...config },
        { nom: exercices.jambes[1], ...config },
        { nom: exercices.jambes[2], ...config },
        { nom: exercices.jambes[3], ...config },
        ...(config.exercicesParSeance >= 5
          ? [{ nom: exercices.jambes[4], ...config }]
          : []),
      ],
    },
    {
      jour: "Jour 4 - Épaules",
      exercices: [
        { nom: exercices.epaules[0], ...config },
        { nom: exercices.epaules[1], ...config },
        { nom: exercices.epaules[2], ...config },
        { nom: exercices.epaules[3], ...config },
      ],
    },
    {
      jour: "Jour 5 - Bras",
      exercices: [
        { nom: exercices.biceps[0], ...config },
        { nom: exercices.biceps[1], ...config },
        { nom: exercices.biceps[2], ...config },
        { nom: exercices.triceps[0], ...config },
        { nom: exercices.triceps[1], ...config },
        ...(config.exercicesParSeance >= 6
          ? [{ nom: exercices.triceps[2], ...config }]
          : []),
      ],
    },
  ];

  if (jours === "6") {
    const cardioText =
      niveau === "debutant"
        ? "20-30 min cardio léger (marche rapide, vélo)"
        : niveau === "intermediaire"
          ? "30-40 min cardio modéré ou circuit training"
          : "40-50 min cardio intense ou HIIT";

    programme.push({
      jour: "Jour 6 - Cardio / Récupération active",
      exercices: [{ nom: cardioText, series: "-", reps: "-", repos: "-" }],
    });
  }

  return programme;
};
