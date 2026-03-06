// app/(tabs)/index.tsx
import {
  Bienvenue,
  QuestionJours,
  QuestionNiveau,
  QuestionObjectif,
  RecapitulatifGeneration,
} from "@/components/generator";
import { AffichageProgramme } from "@/components/programme";
import { Colors } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { useWorkoutGenerator } from "@/hooks/useWorkoutGenerator";
import { ActivityIndicator, StyleSheet, View } from "react-native";

export default function TabOneScreen() {
  const { colorScheme } = useTheme();
  const colors = Colors[colorScheme];

  const {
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
  } = useWorkoutGenerator();

  if (isLoading) {
    return (
      <View
        style={[
          styles.loadingContainer,
          { backgroundColor: colors.background },
        ]}
      >
        <ActivityIndicator size="large" color={colors.tint} />
      </View>
    );
  }

  switch (etape) {
    case "bienvenue":
      return <Bienvenue onStart={handleStartNewWorkout} />;

    case "niveau":
      return <QuestionNiveau onSelect={handleNiveauSelect} />;

    case "jours":
      return <QuestionJours onSelect={handleJoursSelect} onBack={handleBack} />;

    case "objectif":
      return (
        <QuestionObjectif onSelect={handleObjectifSelect} onBack={handleBack} />
      );

    case "recap":
      if (!niveau || !jours || !objectif)
        return <Bienvenue onStart={handleStartNewWorkout} />;
      return (
        <RecapitulatifGeneration
          niveau={niveau}
          jours={jours}
          objectif={objectif}
          onGenerate={handleGenerate}
          onBack={handleBack}
        />
      );

    case "programme":
      if (!programme) return <Bienvenue onStart={handleStartNewWorkout} />;
      return <AffichageProgramme programme={programme} onReset={handleReset} />;

    default:
      return <Bienvenue onStart={handleStartNewWorkout} />;
  }
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
