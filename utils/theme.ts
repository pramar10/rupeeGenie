const LightTheme = {
  dark: false,
  colors: {
    background: "#171D26",
    cardBg: "#11161E",
    buttonBg: "#00C4AA",
    highlightTxt: "#0C1C25",
    primaryCyan: "#00E0C6",
    accentGlow: "#00F5D4",
    textPrimary: "#FFFFFF",
    textSecondary: "#A7B0C0",
    outline: "#3D4755",
    darkOutline: "#0F1624",
    successVariant: "#2FE6C6",
  },
};

const DarkTheme = {
  dark: true,
  colors: {
    background: "#171D26",
    cardBg: "#11161E",
    buttonBg: "#00C4AA",
    highlightTxt: "#0C1C25",
    primaryCyan: "#00E0C6",
    accentGlow: "#00F5D4",
    textPrimary: "#FFFFFF",
    textSecondary: "#A7B0C0",
    outline: "#3D4755",
    darkOutline: "#0F1624",
    successVariant: "#2FE6C6",
  },
};

export type ThemeType = typeof LightTheme;

export const Themes = {
  light: LightTheme,
  dark: DarkTheme,
};
