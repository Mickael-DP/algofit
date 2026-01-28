import {
  BorderRadius,
  Colors,
  Fonts,
  Shadows,
  Spacing,
} from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { exerciceDetailsDB } from "@/utils/exerciceDetails";
import { hapticFeedback } from "@/utils/haptics";
import { useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import { exportPDF } from "../utils/pdfGenerator";
import { Programme } from "../utils/types";
import ExerciceModal from "./ExerciceModal";
import { IconSymbol } from "./ui/icon-symbol";

interface Props {
  programme: Programme;
  onReset: () => void;
}

export default function AffichageProgramme({ programme, onReset }: Props) {
  const { colorScheme } = useTheme();
  const colors = Colors[colorScheme];
  const [isExporting, setIsExporting] = useState(false);
  const [selectedExercice, setSelectedExercice] = useState<string | null>(null);

  const handleExportPDF = async () => {
    hapticFeedback.medium();
    setIsExporting(true);
    try {
      await exportPDF(programme);
      hapticFeedback.success();
    } catch (error) {
      Alert.alert("Erreur", "Impossible d'exporter le PDF");
      hapticFeedback.error();
    } finally {
      setIsExporting(false);
    }
  };

  const handleReset = () => {
    hapticFeedback.light();
    onReset();
  };

  const handleExercicePress = (exerciceNom: string) => {
    hapticFeedback.selection();
    setSelectedExercice(exerciceNom);
  };

  return (
    <>
      <ScrollView
        style={[styles.container, { backgroundColor: colors.background }]}
      >
        <View style={styles.content}>
          <Animated.Text
            entering={FadeInUp.duration(500)}
            style={[
              styles.title,
              { color: colors.text, fontFamily: Fonts.title },
            ]}
          >
            TON PROGRAMME
          </Animated.Text>

          <Animated.View
            entering={FadeInDown.duration(400).delay(200)}
            style={[
              styles.infoCard,
              {
                backgroundColor: colors.surfaceElevated,
                borderColor: colors.border,
              },
              Shadows.small,
            ]}
          >
            <View style={styles.infoRow}>
              <IconSymbol name="chart.bar.fill" size={18} color={colors.tint} />
              <Text
                style={[
                  styles.infoText,
                  { color: colors.text, fontFamily: Fonts.body },
                ]}
              >
                Niveau : {programme.niveau}
              </Text>
            </View>
            <View style={styles.infoRow}>
              <IconSymbol name="calendar" size={18} color={colors.tint} />
              <Text
                style={[
                  styles.infoText,
                  { color: colors.text, fontFamily: Fonts.body },
                ]}
              >
                {programme.jours} jours/semaine
              </Text>
            </View>
            <View style={styles.infoRow}>
              <IconSymbol name="target" size={18} color={colors.tint} />
              <Text
                style={[
                  styles.infoText,
                  { color: colors.text, fontFamily: Fonts.body },
                ]}
              >
                Objectif : {programme.objectif}
              </Text>
            </View>
          </Animated.View>

          {programme.programme.map((seance, index) => (
            <Animated.View
              key={index}
              entering={FadeInDown.duration(400).delay(300 + index * 100)}
              style={[
                styles.seanceCard,
                { backgroundColor: colors.surface, borderColor: colors.border },
                Shadows.small,
              ]}
            >
              <Text
                style={[
                  styles.seanceTitle,
                  { color: colors.tint, fontFamily: Fonts.title },
                ]}
              >
                {seance.jour}
              </Text>
              {seance.exercices.map((exercice, exIndex) => (
                <View
                  key={exIndex}
                  style={[
                    styles.exerciceRow,
                    { borderBottomColor: colors.border },
                  ]}
                >
                  <View style={styles.exerciceContent}>
                    <View style={styles.exerciceHeader}>
                      <Text
                        style={[
                          styles.exerciceNom,
                          {
                            color: colors.text,
                            fontFamily: Fonts.bodySemiBold,
                          },
                        ]}
                      >
                        {exercice.nom}
                      </Text>
                      {exerciceDetailsDB[exercice.nom] && (
                        <Pressable
                          onPress={() => handleExercicePress(exercice.nom)}
                          style={[
                            styles.infoButton,
                            { borderColor: colors.tint },
                          ]}
                        >
                          <IconSymbol
                            name="info.circle"
                            size={20}
                            color={colors.tint}
                          />
                        </Pressable>
                      )}
                    </View>
                    <Text
                      style={[
                        styles.exerciceDetails,
                        { color: colors.textSecondary, fontFamily: Fonts.body },
                      ]}
                    >
                      {exercice.series} séries × {exercice.reps} reps
                    </Text>
                    <Text
                      style={[
                        styles.exerciceRepos,
                        { color: colors.textTertiary, fontFamily: Fonts.body },
                      ]}
                    >
                      Repos : {exercice.repos}
                    </Text>
                  </View>
                </View>
              ))}
            </Animated.View>
          ))}

          <Animated.View entering={FadeInUp.duration(400).delay(400)}>
            <TouchableOpacity
              style={[
                styles.exportButton,
                { backgroundColor: colors.tint },
                Shadows.medium,
              ]}
              onPress={handleExportPDF}
              disabled={isExporting}
            >
              <IconSymbol
                name={isExporting ? "clock.fill" : "arrow.down.doc.fill"}
                size={20}
                color={colors.buttonText}
              />
              <Text
                style={[
                  styles.exportButtonText,
                  { color: colors.buttonText, fontFamily: Fonts.title },
                ]}
              >
                {isExporting ? "EXPORT EN COURS..." : "EXPORTER EN PDF"}
              </Text>
            </TouchableOpacity>
          </Animated.View>

          <Animated.View entering={FadeInUp.duration(400).delay(500)}>
            <TouchableOpacity
              style={[
                styles.resetButton,
                { backgroundColor: colors.surface, borderColor: colors.border },
                Shadows.medium,
              ]}
              onPress={handleReset}
            >
              <IconSymbol name="chevron.left" size={16} color={colors.text} />
              <Text
                style={[
                  styles.resetButtonText,
                  { color: colors.text, fontFamily: Fonts.titleSemiBold },
                ]}
              >
                Créer un nouveau programme
              </Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </ScrollView>

      <ExerciceModal
        visible={selectedExercice !== null}
        exercice={selectedExercice ? exerciceDetailsDB[selectedExercice] : null}
        onClose={() => setSelectedExercice(null)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: Spacing.lg,
    paddingTop: 60,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: Spacing.xl,
    textAlign: "center",
    letterSpacing: 1,
  },
  infoCard: {
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    gap: Spacing.sm,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  infoText: {
    fontSize: 16,
  },
  seanceCard: {
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
  },
  seanceTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: Spacing.md,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  exerciceRow: {
    marginBottom: Spacing.sm,
    paddingBottom: Spacing.sm,
    borderBottomWidth: 1,
  },
  exerciceContent: {
    flex: 1,
  },
  exerciceHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  exerciceNom: {
    fontSize: 16,
    fontWeight: "600",
    flex: 1,
  },
  infoButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: Spacing.sm,
  },
  exerciceDetails: {
    fontSize: 14,
  },
  exerciceRepos: {
    fontSize: 13,
    marginTop: 2,
  },
  exportButton: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginTop: Spacing.sm,
    marginBottom: Spacing.md,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: Spacing.sm,
  },
  exportButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    letterSpacing: 1.5,
  },
  resetButton: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.xxl,
    borderWidth: 2,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: Spacing.sm,
  },
  resetButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
});
