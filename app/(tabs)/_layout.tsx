import { Tabs } from "expo-router";
import React from "react";

import ThemeToggle from "@/components/ThemeToggle";
import { Colors } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

export default function TabLayout() {
  const { colorScheme } = useTheme();
  const colors = Colors[colorScheme];

  return (
    <>
      <ThemeToggle />
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: colors.tint,
          headerShown: false,
          tabBarStyle: { display: "none" },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
          }}
        />
      </Tabs>
    </>
  );
}
