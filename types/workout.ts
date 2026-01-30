// Core workout configuration types
export type Niveau = "debutant" | "intermediaire" | "avance";
export type Jours = "3" | "4" | "5" | "6";
export type Objectif = "muscle" | "force" | "perte";

// Training configuration interface
export interface ConfigEntrainement {
    series: string;
    reps: string;
    repos: string;
    exercicesParSeance: number;
}

// Workout session and program types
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
