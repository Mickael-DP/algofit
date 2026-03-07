// utils/templates.ts
import type {
  ConfigEntrainement,
  ExercicesParGroupe,
  Jours,
  Niveau,
  Seance,
} from "../types";
import { pickRandom } from "./random";

/**
 * Convertit un tableau de noms en exercices avec la config d'entraînement.
 */
function toExercices(noms: string[], config: ConfigEntrainement) {
  return noms.map((nom) => ({ nom, ...config }));
}

export const creerProgramme3Jours = (
  exercices: ExercicesParGroupe,
  config: ConfigEntrainement,
): Seance[] => {
  const n = config.exercicesParSeance;

  // Push : pectoraux en priorité, compléter avec épaules puis triceps
  const pushPecto = pickRandom(exercices.pectoraux, Math.min(2, n));
  const pushEpaules = pickRandom(exercices.epaules, Math.min(2, n - pushPecto.length));
  const pushTriceps = pickRandom(
    exercices.triceps,
    Math.max(0, n - pushPecto.length - pushEpaules.length),
  );

  // Pull : dos en priorité, compléter avec biceps
  const pullDos = pickRandom(exercices.dos, Math.min(3, n));
  const pullBiceps = pickRandom(
    exercices.biceps,
    Math.max(0, n - pullDos.length),
  );

  // Legs : jambes uniquement
  const legs = pickRandom(exercices.jambes, n);

  return [
    {
      jour: "Jour 1 — Push (Pectoraux, Épaules, Triceps)",
      exercices: toExercices(
        [...pushPecto, ...pushEpaules, ...pushTriceps],
        config,
      ),
    },
    {
      jour: "Jour 2 — Pull (Dos, Biceps)",
      exercices: toExercices([...pullDos, ...pullBiceps], config),
    },
    {
      jour: "Jour 3 — Legs (Jambes)",
      exercices: toExercices(legs, config),
    },
  ];
};

export const creerProgramme4Jours = (
  exercices: ExercicesParGroupe,
  config: ConfigEntrainement,
): Seance[] => {
  const n = config.exercicesParSeance;

  // Jour 1 : Pecto + Triceps
  const pecto = pickRandom(exercices.pectoraux, Math.min(3, n));
  const tricepsJ1 = pickRandom(
    exercices.triceps,
    Math.max(0, n - pecto.length),
  );

  // Jour 2 : Dos + Biceps
  const dos = pickRandom(exercices.dos, Math.min(3, n));
  const biceps = pickRandom(exercices.biceps, Math.max(0, n - dos.length));

  // Jour 3 : Jambes
  const jambes = pickRandom(exercices.jambes, n);

  // Jour 4 : Épaules + Triceps (finition)
  const epaules = pickRandom(exercices.epaules, Math.min(4, n));
  const tricepsJ4 = pickRandom(
    exercices.triceps.filter((e) => !tricepsJ1.includes(e)), // évite les doublons inter-séances
    Math.max(0, n - epaules.length),
  );

  return [
    {
      jour: "Jour 1 — Pectoraux & Triceps",
      exercices: toExercices([...pecto, ...tricepsJ1], config),
    },
    {
      jour: "Jour 2 — Dos & Biceps",
      exercices: toExercices([...dos, ...biceps], config),
    },
    {
      jour: "Jour 3 — Jambes",
      exercices: toExercices(jambes, config),
    },
    {
      jour: "Jour 4 — Épaules",
      exercices: toExercices([...epaules, ...tricepsJ4], config),
    },
  ];
};

export const creerProgramme5Ou6Jours = (
  exercices: ExercicesParGroupe,
  config: ConfigEntrainement,
  jours: Jours,
  niveau: Niveau,
): Seance[] => {
  const n = config.exercicesParSeance;

  // Jour 1 : Pecto + finition triceps
  const pectoJ1 = pickRandom(exercices.pectoraux, Math.min(4, n));
  const tricepsJ1 = pickRandom(
    exercices.triceps,
    Math.max(0, n - pectoJ1.length),
  );

  // Jour 2 : Dos + finition biceps
  const dosJ2 = pickRandom(exercices.dos, Math.min(4, n));
  const bicepsJ2 = pickRandom(
    exercices.biceps,
    Math.max(0, n - dosJ2.length),
  );

  // Jour 3 : Jambes
  const jambesJ3 = pickRandom(exercices.jambes, n);

  // Jour 4 : Épaules
  const epaulesJ4 = pickRandom(exercices.epaules, n);

  // Jour 5 : Bras (biceps + triceps déjà utilisés sont évités si possible)
  const bicepsJ5 = pickRandom(
    exercices.biceps.filter((e) => !bicepsJ2.includes(e)).length >= 2
      ? exercices.biceps.filter((e) => !bicepsJ2.includes(e))
      : exercices.biceps,
    Math.ceil(n / 2),
  );
  const tricepsJ5 = pickRandom(
    exercices.triceps.filter((e) => !tricepsJ1.includes(e)).length >= 2
      ? exercices.triceps.filter((e) => !tricepsJ1.includes(e))
      : exercices.triceps,
    Math.floor(n / 2),
  );

  const programme: Seance[] = [
    {
      jour: "Jour 1 — Pectoraux",
      exercices: toExercices([...pectoJ1, ...tricepsJ1], config),
    },
    {
      jour: "Jour 2 — Dos",
      exercices: toExercices([...dosJ2, ...bicepsJ2], config),
    },
    {
      jour: "Jour 3 — Jambes",
      exercices: toExercices(jambesJ3, config),
    },
    {
      jour: "Jour 4 — Épaules",
      exercices: toExercices(epaulesJ4, config),
    },
    {
      jour: "Jour 5 — Bras",
      exercices: toExercices([...bicepsJ5, ...tricepsJ5], config),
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
      jour: "Jour 6 — Cardio / Récupération active",
      exercices: [{ nom: cardioText, series: "-", reps: "-", repos: "-" }],
    });
  }

  return programme;
};
