import { useState } from "react";
import type { Jours, Niveau, Objectif, Programme } from "../types";
import { generateWorkout } from "../utils/programGenerator";

type Etape =
    | "bienvenue"
    | "niveau"
    | "jours"
    | "objectif"
    | "recap"
    | "programme";

export function useWorkoutGenerator() {
    const [etape, setEtape] = useState<Etape>("bienvenue");
    const [niveau, setNiveau] = useState<Niveau | null>(null);
    const [jours, setJours] = useState<Jours | null>(null);
    const [objectif, setObjectif] = useState<Objectif | null>(null);
    const [programme, setProgramme] = useState<Programme | null>(null);

    const handleNiveauSelect = (selectedNiveau: Niveau) => {
        setNiveau(selectedNiveau);
        setEtape("jours");
    };

    const handleJoursSelect = (selectedJours: Jours) => {
        setJours(selectedJours);
        setEtape("objectif");
    };

    const handleObjectifSelect = (selectedObjectif: Objectif) => {
        setObjectif(selectedObjectif);
        setEtape("recap");
    };

    const handleGenerate = () => {
        if (niveau && jours && objectif) {
            const workout = generateWorkout(niveau, jours, objectif);
            setProgramme(workout);
            setEtape("programme");
        }
    };

    const handleReset = () => {
        setEtape("bienvenue");
        setNiveau(null);
        setJours(null);
        setObjectif(null);
        setProgramme(null);
    };

    const goToEtape = (nouvelleEtape: Etape) => {
        setEtape(nouvelleEtape);
    };

    return {
        etape,
        niveau,
        jours,
        objectif,
        programme,
        handleNiveauSelect,
        handleJoursSelect,
        handleObjectifSelect,
        handleGenerate,
        handleReset,
        setEtape: goToEtape,
    };
}
