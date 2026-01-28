import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { Pressable, StyleSheet } from "react-native";

export default function ThemeToggle() {
  const { colorScheme, setThemeMode } = useTheme();
  const colors = Colors[colorScheme];

  const toggleTheme = () => {
    setThemeMode(colorScheme === "dark" ? "light" : "dark");
  };

  return (
    <Pressable style={styles.container} onPress={toggleTheme}>
      <IconSymbol
        name={colorScheme === "dark" ? "moon.stars.fill" : "sun.max.fill"}
        size={28}
        color={colorScheme === "dark" ? "#FFFFFF" : "#121212"}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 50,
    right: 20,
    zIndex: 1000,
    padding: 10,
  },
});
