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
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import type { Niveau } from "../../types";
import { IconSymbol } from "../ui/icon-symbol";

interface Props {
  onSelect: (niveau: Niveau) => void;
}

export default function QuestionNiveau({ onSelect }: Props) {
  const { colorScheme } = useTheme();
  const colors = Colors[colorScheme];

  const handleSelect = (niveau: Niveau) => {
    hapticFeedback.light();
    onSelect(niveau);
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
          QUEL EST TON NIVEAU ?
        </Animated.Text>
        <Animated.Text
          entering={FadeInUp.duration(400).delay(100)}
          style={[
            styles.subtitle,
            { color: colors.textSecondary, fontFamily: Fonts.body },
          ]}
        >
          Choisis celui qui te correspond le mieux
        </Animated.Text>

        <View style={styles.optionsContainer}>
          <Animated.View entering={FadeInDown.duration(400).delay(200)}>
            <TouchableOpacity
              style={[
                styles.option,
                { backgroundColor: colors.surface, borderColor: colors.border },
                Shadows.small,
              ]}
              onPress={() => handleSelect("debutant")}
            >
              <IconSymbol
                name="leaf.fill"
                size={32}
                color={colors.tint}
                style={styles.icon}
              />
              <Text
                style={[
                  styles.optionTitle,
                  { color: colors.text, fontFamily: Fonts.titleSemiBold },
                ]}
              >
                Débutant
              </Text>
              <Text
                style={[
                  styles.optionDescription,
                  { color: colors.textSecondary, fontFamily: Fonts.body },
                ]}
              >
                Je commence la musculation
              </Text>
            </TouchableOpacity>
          </Animated.View>

          <Animated.View entering={FadeInDown.duration(400).delay(300)}>
            <TouchableOpacity
              style={[
                styles.option,
                { backgroundColor: colors.surface, borderColor: colors.border },
                Shadows.small,
              ]}
              onPress={() => handleSelect("intermediaire")}
            >
              <IconSymbol
                name="figure.strengthtraining.traditional"
                size={32}
                color={colors.tint}
                style={styles.icon}
              />
              <Text
                style={[
                  styles.optionTitle,
                  { color: colors.text, fontFamily: Fonts.titleSemiBold },
                ]}
              >
                Intermédiaire
              </Text>
              <Text
                style={[
                  styles.optionDescription,
                  { color: colors.textSecondary, fontFamily: Fonts.body },
                ]}
              >
                Je m&apos;entraîne depuis 6+ mois
              </Text>
            </TouchableOpacity>
          </Animated.View>

          <Animated.View entering={FadeInDown.duration(400).delay(400)}>
            <TouchableOpacity
              style={[
                styles.option,
                { backgroundColor: colors.surface, borderColor: colors.border },
                Shadows.small,
              ]}
              onPress={() => handleSelect("avance")}
            >
              <IconSymbol
                name="trophy.fill"
                size={32}
                color={colors.tint}
                style={styles.icon}
              />
              <Text
                style={[
                  styles.optionTitle,
                  { color: colors.text, fontFamily: Fonts.titleSemiBold },
                ]}
              >
                Avancé
              </Text>
              <Text
                style={[
                  styles.optionDescription,
                  { color: colors.textSecondary, fontFamily: Fonts.body },
                ]}
              >
                Je m&apos;entraîne depuis 2+ ans
              </Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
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
  },
});
