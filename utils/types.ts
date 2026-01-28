// utils/types.ts

export type Niveau = "debutant" | "intermediaire" | "avance";
export type Jours = "3" | "4" | "5" | "6";
export type Objectif = "muscle" | "force" | "perte";

export interface ConfigEntrainement {
  series: string;
  reps: string;
  repos: string;
  exercicesParSeance: number;
}

export interface Exercice {
  nom: string;
  series: string;
  reps: string;
  repos: string;
}

export interface Seance {
  jour: string;
  exercices: Exercice[];
}

export interface Programme {
  niveau: Niveau;
  jours: Jours;
  objectif: Objectif;
  programme: Seance[];
}

export interface ExercicesParGroupe {
  pectoraux: string[];
  dos: string[];
  jambes: string[];
  epaules: string[];
  biceps: string[];
  triceps: string[];
}
