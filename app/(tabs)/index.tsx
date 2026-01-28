// App.tsx
import { useState } from "react";
import AffichageProgramme from "../../components/AffichageProgramme";
import Bienvenue from "../../components/Bienvenue";
import QuestionJours from "../../components/QuestionJours";
import QuestionNiveau from "../../components/QuestionNiveau";
import QuestionObjectif from "../../components/QuestionObjectif";
import RecapitulatifGeneration from "../../components/RecapitulatifGeneration";
import { generateWorkout } from "../../utils/programGenerator";
import { Jours, Niveau, Objectif, Programme } from "../../utils/types";

type Etape =
  | "bienvenue"
  | "niveau"
  | "jours"
  | "objectif"
  | "recap"
  | "programme";

export default function App() {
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

  if (etape === "bienvenue") {
    return <Bienvenue onStart={() => setEtape("niveau")} />;
  }

  // Navigation
  if (etape === "niveau") {
    return <QuestionNiveau onSelect={handleNiveauSelect} />;
  }

  if (etape === "jours") {
    return (
      <QuestionJours
        onSelect={handleJoursSelect}
        onBack={() => setEtape("niveau")}
      />
    );
  }

  if (etape === "objectif") {
    return (
      <QuestionObjectif
        onSelect={handleObjectifSelect}
        onBack={() => setEtape("jours")}
      />
    );
  }

  if (etape === "recap" && niveau && jours && objectif) {
    return (
      <RecapitulatifGeneration
        niveau={niveau}
        jours={jours}
        objectif={objectif}
        onGenerate={handleGenerate}
        onBack={() => setEtape("objectif")}
      />
    );
  }

  if (etape === "programme" && programme) {
    return <AffichageProgramme programme={programme} onReset={handleReset} />;
  }

  return <Bienvenue onStart={() => setEtape("niveau")} />;
}
