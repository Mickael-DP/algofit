// Exercise-related types
export interface ExercicesParGroupe {
    pectoraux: string[];
    dos: string[];
    epaules: string[];
    biceps: string[];
    triceps: string[];
    jambes: string[];
    abdos: string[];
}

export interface ExerciceDetail {
    nom: string;
    description: string;
    musclesPrincipaux: string[];
    musclesSecondaires: string[];
    conseils: string[];
}
