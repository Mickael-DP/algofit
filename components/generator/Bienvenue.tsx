import {
  BorderRadius,
  Colors,
  Fonts,
  Shadows,
  Spacing,
} from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { hapticFeedback } from "@/utils/haptics";
import { useEffect } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  Easing,
  FadeInDown,
  FadeInUp,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { IconSymbol } from "../ui/icon-symbol";

interface BienvenueProps {
  onStart: () => void;
}

// Composant particule flottante
function FloatingParticle({
  delay = 0,
  colorScheme,
}: {
  delay?: number;
  colorScheme: "light" | "dark";
}) {
  const translateY = useSharedValue(0);
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0);
  const colors = Colors[colorScheme];

  useEffect(() => {
    // Animation d'apparition initiale
    scale.value = withDelay(delay, withSpring(1, { damping: 8 }));

    // Animation de flottement continu
    translateY.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(-20, {
            duration: 3000,
            easing: Easing.inOut(Easing.ease),
          }),
          withTiming(20, { duration: 3000, easing: Easing.inOut(Easing.ease) }),
        ),
        -1, // Infini
        true,
      ),
    );

    // Animation d'opacité continue
    opacity.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(0.6, { duration: 2000 }),
          withTiming(0.2, { duration: 2000 }),
        ),
        -1, // Infini
        true,
      ),
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }, { scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[styles.particle, { backgroundColor: colors.tint }, animatedStyle]}
    />
  );
}

export default function Bienvenue({ onStart }: BienvenueProps) {
  const { colorScheme } = useTheme();
  const colors = Colors[colorScheme ?? "dark"];
  const scale = useSharedValue(1);

  // Animation de pulsation du bouton
  useEffect(() => {
    scale.value = withRepeat(
      withSequence(
        withSpring(1.05, { damping: 10 }),
        withSpring(1, { damping: 10 }),
      ),
      -1,
      true,
    );
  }, []);

  const animatedButtonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handleStart = () => {
    hapticFeedback.medium();
    onStart();
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Particules flottantes en arrière-plan */}
      <View style={styles.particlesContainer}>
        <View style={[styles.particleWrapper, { top: "15%", left: "10%" }]}>
          <FloatingParticle delay={0} colorScheme={colorScheme ?? "dark"} />
        </View>
        <View style={[styles.particleWrapper, { top: "25%", right: "15%" }]}>
          <FloatingParticle delay={300} colorScheme={colorScheme ?? "dark"} />
        </View>
        <View style={[styles.particleWrapper, { top: "45%", left: "20%" }]}>
          <FloatingParticle delay={600} colorScheme={colorScheme ?? "dark"} />
        </View>
        <View style={[styles.particleWrapper, { top: "60%", right: "25%" }]}>
          <FloatingParticle delay={900} colorScheme={colorScheme ?? "dark"} />
        </View>
        <View style={[styles.particleWrapper, { top: "75%", left: "15%" }]}>
          <FloatingParticle delay={1200} colorScheme={colorScheme ?? "dark"} />
        </View>
        <View style={[styles.particleWrapper, { top: "35%", right: "10%" }]}>
          <FloatingParticle delay={1500} colorScheme={colorScheme ?? "dark"} />
        </View>
      </View>

      <View style={styles.content}>
        {/* Logo avec animation */}
        <Animated.View
          entering={FadeInUp.duration(800).delay(200)}
          style={styles.logoContainer}
        >
          <Image
            source={require("@/assets/images/logo-algoFit.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </Animated.View>

        {/* Tagline */}
        <Animated.View
          entering={FadeInUp.duration(800).delay(400)}
          style={styles.taglineContainer}
        >
          <Text
            style={[
              styles.tagline,
              { color: colors.text, fontFamily: Fonts.title },
            ]}
          >
            TON COACH IA PERSONNEL
          </Text>
          <Text
            style={[
              styles.subtitle,
              { color: colors.textSecondary, fontFamily: Fonts.body },
            ]}
          >
            Programmes sur-mesure en 30 secondes
          </Text>
        </Animated.View>

        {/* Features cards */}
        <Animated.View
          entering={FadeInUp.duration(800).delay(600)}
          style={styles.featuresContainer}
        >
          <View
            style={[
              styles.featureCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <IconSymbol name="sparkles" size={24} color={colors.tint} />
            <Text
              style={[
                styles.featureText,
                { color: colors.textSecondary, fontFamily: Fonts.body },
              ]}
            >
              100% personnalisé
            </Text>
          </View>

          <View
            style={[
              styles.featureCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <IconSymbol
              name="chart.line.uptrend.xyaxis"
              size={24}
              color={colors.tint}
            />
            <Text
              style={[
                styles.featureText,
                { color: colors.textSecondary, fontFamily: Fonts.body },
              ]}
            >
              Résultats garantis
            </Text>
          </View>

          <View
            style={[
              styles.featureCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <IconSymbol name="bolt.fill" size={24} color={colors.tint} />
            <Text
              style={[
                styles.featureText,
                { color: colors.textSecondary, fontFamily: Fonts.body },
              ]}
            >
              Rapide & efficace
            </Text>
          </View>
        </Animated.View>

        {/* CTA Button */}
        <Animated.View
          entering={FadeInDown.duration(800).delay(800)}
          style={[animatedButtonStyle, styles.buttonWrapper]}
        >
          <Pressable
            style={[
              styles.button,
              { backgroundColor: colors.tint },
              Shadows.large,
            ]}
            onPress={handleStart}
          >
            <Text
              style={[
                styles.buttonText,
                { color: colors.buttonText, fontFamily: Fonts.title },
              ]}
            >
              COMMENCER
            </Text>
            <IconSymbol
              name="arrow.right"
              size={20}
              color={colors.buttonText}
            />
          </Pressable>
        </Animated.View>

        {/* Footer info */}
        <Animated.View
          entering={FadeInUp.duration(800).delay(1000)}
          style={styles.footer}
        >
          <IconSymbol
            name="checkmark.seal.fill"
            size={16}
            color={colors.textTertiary}
          />
          <Text
            style={[
              styles.footerText,
              { color: colors.textTertiary, fontFamily: Fonts.body },
            ]}
          >
            Gratuit • Sans inscription • Instantané
          </Text>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  particlesContainer: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },
  particleWrapper: {
    position: "absolute",
  },
  particle: {
    width: 8,
    height: 8,
    borderRadius: 4,
    opacity: 0.3,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.lg,
    paddingBottom: Spacing.xxl,
    zIndex: 1,
  },
  logoContainer: {
    marginBottom: Spacing.md,
  },
  logo: {
    width: 320,
    height: 160,
  },
  taglineContainer: {
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  tagline: {
    fontSize: 24,
    fontWeight: "bold",
    letterSpacing: 2,
    marginBottom: Spacing.xs,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    opacity: 0.8,
  },
  featuresContainer: {
    width: "100%",
    gap: Spacing.md,
    marginBottom: Spacing.xxl,
  },
  featureCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
  },
  featureText: {
    fontSize: 15,
    fontWeight: "500",
  },
  buttonWrapper: {
    width: "100%",
    marginBottom: Spacing.lg,
  },
  button: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.md,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: Spacing.sm,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 2,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    opacity: 0.6,
  },
  footerText: {
    fontSize: 13,
  },
});
