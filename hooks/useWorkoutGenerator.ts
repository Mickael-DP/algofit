import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { generateWorkout } from '@/utils/programGenerator';
import { Niveau, Jours, Objectif, Programme } from '@/types';

type Etape = 'bienvenue' | 'niveau' | 'jours' | 'objectif' | 'recap' | 'programme';

const STORAGE_KEY = 'dernierProgramme';

export function useWorkoutGenerator() {
  const [etape, setEtape] = useState<Etape>('bienvenue');
  const [niveau, setNiveau] = useState<Niveau | null>(null);
  const [jours, setJours] = useState<Jours | null>(null);
  const [objectif, setObjectif] = useState<Objectif | null>(null);
  const [programme, setProgramme] = useState<Programme | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const chargerProgramme = async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) {
          const savedProgramme = JSON.parse(saved);
          setProgramme(savedProgramme);
          setEtape('programme');
        }
      } catch (error) {
        console.error('Erreur chargement programme:', error);
      } finally {
        setIsLoading(false);
      }
    };
    chargerProgramme();
  }, []);

  const handleNiveauSelect = (selectedNiveau: Niveau) => {
    setNiveau(selectedNiveau);
    setEtape('jours');
  };

  const handleJoursSelect = (selectedJours: Jours) => {
    setJours(selectedJours);
    setEtape('objectif');
  };

  const handleObjectifSelect = (selectedObjectif: Objectif) => {
    setObjectif(selectedObjectif);
    setEtape('recap');
  };

  const handleGenerate = async () => {
    if (niveau && jours && objectif) {
      const workout = generateWorkout(niveau, jours, objectif);
      setProgramme(workout);
    
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(workout));
      } catch (error) {
        console.error('Erreur sauvegarde programme:', error);
      }
      
      setEtape('programme');
    }
  };

  const handleReset = async () => {
    setEtape('bienvenue');
    setNiveau(null);
    setJours(null);
    setObjectif(null);
    setProgramme(null);
    
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Erreur suppression programme:', error);
    }
  };

  const handleStartNewWorkout = () => {
    setEtape('niveau');
  };

  const handleBack = () => {
    switch (etape) {
      case 'jours':
        setEtape('niveau');
        break;
      case 'objectif':
        setEtape('jours');
        break;
      case 'recap':
        setEtape('objectif');
        break;
      default:
        break;
    }
  };

  return {
    etape,
    niveau,
    jours,
    objectif,
    programme,
    isLoading,
    handleNiveauSelect,
    handleJoursSelect,
    handleObjectifSelect,
    handleGenerate,
    handleReset,
    handleStartNewWorkout,
    handleBack,
    setEtape,
  };
}