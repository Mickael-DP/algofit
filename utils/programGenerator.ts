// utils/programGenerator.ts
import { configurationsEntrainement } from "./configs";
import { exercicesParNiveau } from "./exercices";
import {
  creerProgramme3Jours,
  creerProgramme4Jours,
  creerProgramme5Ou6Jours,
} from "./templates";
import { Jours, Niveau, Objectif, Programme } from "./types";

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
