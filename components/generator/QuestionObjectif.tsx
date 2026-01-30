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
import type { Objectif } from "../../types";
import { IconSymbol } from "../ui/icon-symbol";

interface Props {
  onSelect: (objectif: Objectif) => void;
  onBack: () => void;
}

export default function QuestionObjectif({ onSelect, onBack }: Props) {
  const { colorScheme } = useTheme();
  const colors = Colors[colorScheme];

  const objectifOptions: {
    value: Objectif;
    icon: string;
    label: string;
    description: string;
  }[] = [
      {
        value: "muscle",
        icon: "figure.arms.open",
        label: "Prise de muscle",
        description: "8-12 reps, volume modéré",
      },
      {
        value: "force",
        icon: "figure.strengthtraining.traditional",
        label: "Gain de force",
        description: "3-6 reps, charges lourdes",
      },
      {
        value: "perte",
        icon: "flame.fill",
        label: "Perte de poids",
        description: "12-20 reps, repos courts",
      },
    ];

  const handleSelect = (objectif: Objectif) => {
    hapticFeedback.light();
    onSelect(objectif);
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
          QUEL EST TON OBJECTIF ?
        </Animated.Text>
        <Animated.Text
          entering={FadeInUp.duration(400).delay(100)}
          style={[
            styles.subtitle,
            { color: colors.textSecondary, fontFamily: Fonts.body },
          ]}
        >
          On adaptera ton programme en fonction
        </Animated.Text>

        <View style={styles.optionsContainer}>
          {objectifOptions.map((option, index) => (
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
                <IconSymbol
                  name={option.icon as any}
                  size={40}
                  color={colors.tint}
                  style={styles.icon}
                />
                <Text
                  style={[
                    styles.optionTitle,
                    { color: colors.text, fontFamily: Fonts.titleSemiBold },
                  ]}
                >
                  {option.label}
                </Text>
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

        <Animated.View entering={FadeInLeft.duration(400).delay(500)}>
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
    alignItems: "center",
  },
  icon: {
    marginBottom: Spacing.sm,
  },
  optionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 5,
  },
  optionDescription: {
    fontSize: 14,
    textAlign: "center",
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
