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
} from "react-native-reanimated";
import type { Jours } from "../../types";
import { IconSymbol } from "../ui/icon-symbol";

interface Props {
  onSelect: (jours: Jours) => void;
  onBack: () => void;
}

export default function QuestionJours({ onSelect, onBack }: Props) {
  const { colorScheme } = useTheme();
  const colors = Colors[colorScheme];

  const joursOptions: { value: Jours; label: string; description: string }[] = [
    {
      value: "3",
      label: "3 jours",
      description: "Full body ou Push/Pull/Legs",
    },
    { value: "4", label: "4 jours", description: "Upper/Lower ou PPL" },
    { value: "5", label: "5 jours", description: "Bro split classique" },
    { value: "6", label: "6 jours", description: "Programme intensif" },
  ];

  const handleSelect = (jours: Jours) => {
    hapticFeedback.light();
    onSelect(jours);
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
          COMBIEN DE JOURS PAR SEMAINE ?
        </Animated.Text>
        <Animated.Text
          entering={FadeInUp.duration(400).delay(100)}
          style={[
            styles.subtitle,
            { color: colors.textSecondary, fontFamily: Fonts.body },
          ]}
        >
          Sois réaliste avec ton emploi du temps
        </Animated.Text>

        <View style={styles.optionsContainer}>
          {joursOptions.map((option, index) => (
            <Animated.View
              key={option.value}
              entering={FadeInDown.duration(400).delay(200 + index * 100)}
            >
              <TouchableOpacity
                style={[
                  styles.option,
                  {
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                  },
                  Shadows.small,
                ]}
                onPress={() => handleSelect(option.value)}
              >
                <View style={styles.optionHeader}>
                  <IconSymbol name="calendar" size={24} color={colors.tint} />
                  <Text
                    style={[
                      styles.optionTitle,
                      { color: colors.text, fontFamily: Fonts.titleSemiBold },
                    ]}
                  >
                    {option.label}
                  </Text>
                </View>
                <Text
                  style={[
                    styles.optionDescription,
                    { color: colors.textSecondary, fontFamily: Fonts.body },
                  ]}
                >
                  {option.description}
                </Text>
              </TouchableOpacity>
            </Animated.View>
          ))}
        </View>

        <Animated.View entering={FadeInLeft.duration(400).delay(600)}>
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <IconSymbol
              name="chevron.left"
              size={16}
              color={colors.textSecondary}
            />
            <Text
              style={[
                styles.backButtonText,
                { color: colors.textSecondary, fontFamily: Fonts.body },
              ]}
            >
              Retour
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
  optionsContainer: {
    gap: Spacing.md,
  },
  option: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 2,
  },
  optionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginBottom: 5,
  },
  optionTitle: {
    fontSize: 20,
    fontWeight: "bold",
  },
  optionDescription: {
    fontSize: 14,
    marginLeft: 32,
  },
  backButton: {
    marginTop: Spacing.xl,
    padding: Spacing.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.xs,
  },
  backButtonText: {
    fontSize: 16,
    textAlign: "center",
  },
});
