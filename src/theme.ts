import {
  DarkTheme as NavigationDarkTheme,
  Theme as NavigationTheme,
} from "@react-navigation/native";
import { MD3DarkTheme, MD3Theme, configureFonts } from "react-native-paper";

const fontConfig = configureFonts({
  config: {
    fontFamily: "System",
  },
});

export const paperTheme: MD3Theme = {
  ...MD3DarkTheme,
  fonts: fontConfig,
  colors: {
    ...MD3DarkTheme.colors,
    primary: "#7c3aed",
    secondary: "#22d3ee",
    background: "#0b1220",
    surface: "#111827",
    surfaceVariant: "#1f2937",
    outline: "#334155",
    onSurface: "#e5e7eb",
    onPrimary: "#f8fafc",
    onSecondary: "#0f172a",
  },
};

export const navigationTheme: NavigationTheme = {
  ...NavigationDarkTheme,
  colors: {
    ...NavigationDarkTheme.colors,
    background: paperTheme.colors.background,
    card: paperTheme.colors.surface,
    border: paperTheme.colors.outline,
    primary: paperTheme.colors.primary,
    text: paperTheme.colors.onSurface,
  },
};
