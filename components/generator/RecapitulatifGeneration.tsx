import {
  BorderRadius,
  Colors,
  Fonts,
  Shadows,
  Spacing,
} from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { hapticFeedback } from "@/utils/haptics";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, {
  FadeInDown,
  FadeInLeft,
  FadeInUp,
  ZoomIn,
} from "react-native-reanimated";
import type { Jours, Niveau, Objectif } from "../../types";
import { IconSymbol } from "../ui/icon-symbol";

interface Props {
  niveau: Niveau;
  jours: Jours;
  objectif: Objectif;
  onGenerate: () => void;
  onBack: () => void;
}

const getNiveauLabel = (niveau: Niveau) => {
  const labels = {
    debutant: "Débutant",
    intermediaire: "Intermédiaire",
    avance: "Avancé",
  };
  return labels[niveau];
};

const getObjectifLabel = (objectif: Objectif) => {
  const labels = {
    muscle: "Prise de muscle",
    force: "Gain de force",
    perte: "Perte de poids",
  };
  return labels[objectif];
};

export default function RecapitulatifGeneration({
  niveau,
  jours,
  objectif,
  onGenerate,
  onBack,
}: Props) {
  const { colorScheme } = useTheme();
  const colors = Colors[colorScheme];

  const handleGenerate = () => {
    hapticFeedback.success();
    onGenerate();
  };

  const handleBack = () => {
    hapticFeedback.selection();
    onBack();
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <Animated.Text
          entering={FadeInUp.duration(400)}
          style={[
            styles.title,
            { color: colors.text, fontFamily: Fonts.title },
          ]}
        >
          RÉCAPITULATIF
        </Animated.Text>
        <Animated.Text
          entering={FadeInUp.duration(400).delay(100)}
          style={[
            styles.subtitle,
            { color: colors.textSecondary, fontFamily: Fonts.body },
          ]}
        >
          Vérifie tes choix avant de générer
        </Animated.Text>

        <Animated.View
          entering={ZoomIn.duration(500).delay(200)}
          style={[
            styles.recapCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
            Shadows.medium,
          ]}
        >
          <View style={styles.recapItem}>
            <Text
              style={[
                styles.recapLabel,
                { color: colors.textSecondary, fontFamily: Fonts.body },
              ]}
            >
              Niveau
            </Text>
            <View style={styles.recapValueRow}>
              <IconSymbol name="star.fill" size={20} color={colors.tint} />
              <Text
                style={[
                  styles.recapValue,
                  { color: colors.text, fontFamily: Fonts.titleSemiBold },
                ]}
              >
                {getNiveauLabel(niveau)}
              </Text>
            </View>
          </View>

          <View
            style={[styles.separator, { backgroundColor: colors.border }]}
          />

          <View style={styles.recapItem}>
            <Text
              style={[
                styles.recapLabel,
                { color: colors.textSecondary, fontFamily: Fonts.body },
              ]}
            >
              Fréquence
            </Text>
            <View style={styles.recapValueRow}>
              <IconSymbol name="calendar" size={20} color={colors.tint} />
              <Text
                style={[
                  styles.recapValue,
                  { color: colors.text, fontFamily: Fonts.titleSemiBold },
                ]}
              >
                {jours} jours/semaine
              </Text>
            </View>
          </View>

          <View
            style={[styles.separator, { backgroundColor: colors.border }]}
          />

          <View style={styles.recapItem}>
            <Text
              style={[
                styles.recapLabel,
                { color: colors.textSecondary, fontFamily: Fonts.body },
              ]}
            >
              Objectif
            </Text>
            <View style={styles.recapValueRow}>
              <IconSymbol name="target" size={20} color={colors.tint} />
              <Text
                style={[
                  styles.recapValue,
                  { color: colors.text, fontFamily: Fonts.titleSemiBold },
                ]}
              >
                {getObjectifLabel(objectif)}
              </Text>
            </View>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(500).delay(400)}>
          <TouchableOpacity
            style={[
              styles.generateButton,
              { backgroundColor: colors.tint },
              Shadows.large,
            ]}
            onPress={handleGenerate}
          >
            <Text
              style={[
                styles.generateButtonText,
                { color: colors.buttonText, fontFamily: Fonts.title },
              ]}
            >
              ✨ GÉNÉRER MON PROGRAMME
            </Text>
          </TouchableOpacity>
        </Animated.View>

        <Animated.View entering={FadeInLeft.duration(400).delay(600)}>
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Text
              style={[
                styles.backButtonText,
                { color: colors.textSecondary, fontFamily: Fonts.body },
              ]}
            >
              ← Modifier mes choix
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: Spacing.lg,
    justifyContent: "center",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: Spacing.sm,
    textAlign: "center",
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: Spacing.xxl,
    textAlign: "center",
  },
  recapCard: {
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
    borderWidth: 1,
  },
  recapItem: {
    paddingVertical: Spacing.md,
  },
  recapLabel: {
    fontSize: 14,
    marginBottom: 5,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  recapValue: {
    fontSize: 20,
    fontWeight: "bold",
  },
  separator: {
    height: 1,
  },
  generateButton: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginTop: Spacing.xl,
  },
  generateButtonText: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    letterSpacing: 1.5,
  },
  backButton: {
    marginTop: Spacing.lg,
    padding: Spacing.md,
  },
  backButtonText: {
    fontSize: 16,
    textAlign: "center",
  },
  recapValueRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
});
