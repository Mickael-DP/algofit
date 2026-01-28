/**
 * Workout Generator Theme - Jaune Néon & Anthracite
 * Priorité : Dark Mode avec Jaune Volt (#D4FF00)
 */

import { Platform } from "react-native";

// Palette principale
const VOLT_YELLOW = "#D4FF00";
const ANTHRACITE = "#121212";
const DARK_SURFACE = "#1E1E1E";
const DARKER_SURFACE = "#0A0A0A";

// Dark mode (prioritaire)
const darkGray = {
  bg: "#0D0D0D", // Background principal (évite ghosting)
  surface: "#1A1A1A", // Cartes/surfaces
  surfaceElevated: "#252525", // Surfaces surélevées
  border: "#2A2A2A", // Bordures subtiles
};

// Light mode
const lightGray = {
  bg: "#F8F8F8",
  surface: "#FFFFFF",
  surfaceElevated: "#F0F0F0",
  border: "#E5E5E5",
};

export const Colors = {
  light: {
    // Backgrounds
    background: lightGray.bg,
    surface: lightGray.surface,
    surfaceElevated: lightGray.surfaceElevated,

    // Textes
    text: "#0D0D0D",
    textSecondary: "#666666",
    textTertiary: "#999999",

    // Accents
    tint: ANTHRACITE, // Boutons principaux = noir
    accent: VOLT_YELLOW, // Accents limités
    accentText: "#0D0D0D", // Texte sur fond jaune
    buttonText: "#FFFFFF",

    // UI Elements
    border: lightGray.border,
    icon: "#666666",
    success: "#00C853",
    warning: "#FFB300",
    error: "#FF5252",
  },
  dark: {
    // Backgrounds
    background: darkGray.bg,
    surface: darkGray.surface,
    surfaceElevated: darkGray.surfaceElevated,

    // Textes
    text: "#FFFFFF",
    textSecondary: "#B0B0B0",
    textTertiary: "#707070",

    // Accents
    tint: VOLT_YELLOW, // Jaune néon en principal
    accent: VOLT_YELLOW,
    accentText: "#0D0D0D", // Texte noir sur jaune
    buttonText: "#0D0D0D",

    // UI Elements
    border: darkGray.border,
    icon: "#B0B0B0",
    success: "#00E676",
    warning: "#FFD740",
    error: "#FF6B6B",
  },
};

export const Fonts = Platform.select({
  ios: {
    title: "Rajdhani_700Bold",
    titleSemiBold: "Rajdhani_600SemiBold",
    body: "Inter_400Regular",
    bodySemiBold: "Inter_600SemiBold",
    mono: "ui-monospace",
  },
  android: {
    title: "Rajdhani_700Bold",
    titleSemiBold: "Rajdhani_600SemiBold",
    body: "Inter_400Regular",
    bodySemiBold: "Inter_600SemiBold",
    mono: "monospace",
  },
  default: {
    title: "Rajdhani_700Bold",
    titleSemiBold: "Rajdhani_600SemiBold",
    body: "Inter_400Regular",
    bodySemiBold: "Inter_600SemiBold",
    mono: "monospace",
  },
  web: {
    title: "'Rajdhani', 'SF Pro Display', system-ui, sans-serif",
    titleSemiBold: "'Rajdhani', 'SF Pro Display', system-ui, sans-serif",
    body: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
    bodySemiBold: "'Inter', system-ui, -apple-system, sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Courier New', monospace",
  },
});

// Utilitaires pour les ombres
export const Shadows = {
  small: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  large: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
};

// Espacements cohérents
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// Radius
export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};
