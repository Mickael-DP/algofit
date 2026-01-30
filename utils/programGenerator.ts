// utils/programGenerator.ts
import { configurationsEntrainement, exercicesParNiveau } from "../data";
import type { Jours, Niveau, Objectif, Programme } from "../types";
import {
  creerProgramme3Jours,
  creerProgramme4Jours,
  creerProgramme5Ou6Jours,
} from "./templates";

export const generateWorkout = (
  niveau: Niveau,
  jours: Jours,
  objectif: Objectif,
): Programme => {
  const exercices = exercicesParNiveau[niveau];
  const config = configurationsEntrainement[niveau][objectif];

  let programme;

  if (jours === "3") {
    programme = creerProgramme3Jours(exercices, config);
  } else if (jours === "4") {
    programme = creerProgramme4Jours(exercices, config);
  } else {
    programme = creerProgramme5Ou6Jours(exercices, config, jours, niveau);
  }

  return {
    niveau,
    jours,
    objectif,
    programme,
  };
};
