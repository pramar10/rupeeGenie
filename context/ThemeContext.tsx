import { createContext, useContext, useEffect, useState } from "react";
import { Appearance } from "react-native";
import { Themes, ThemeType } from "../utils/theme";

type Mode = "light" | "dark";

interface ThemeContextProps {
  theme: ThemeType;
  mode: Mode;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextProps>({
  theme: Themes.light,
  mode: "light",
  toggleTheme: () => {},
});

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const colorScheme = Appearance.getColorScheme() as Mode;
  const [mode, setMode] = useState<Mode>(colorScheme ?? "light");

  useEffect(() => {
    const listener = Appearance.addChangeListener((prefs) => {
      setMode(prefs.colorScheme as Mode);
    });

    return () => listener.remove();
  }, []);

  const toggleTheme = () => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  const theme = mode === "dark" ? Themes.dark : Themes.light;

  return (
    <ThemeContext.Provider value={{ theme, mode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useAppTheme = () => useContext(ThemeContext);
