
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { useColorScheme } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type ThemeMode = "light" | "dark";

export const lightColors = {
  background: "#FFFCF5",
  surface: "#FFFFFF",
  primary: "#15558B",
  darkPrimary: "#103D70",
  text: "#103D70",
  muted: "#55728A",
  border: "#E0EAF0",
  softBlue: "#DDF1FC",
  input: "#F7FAFC",
  danger: "#C65D69",
};

export const darkColors = {
  background: "#101C2B",
  surface: "#1B2B3D",
  primary: "#70B9ED",
  darkPrimary: "#D7ECFF",
  text: "#EAF4FC",
  muted: "#A7BDCE",
  border: "#30465B",
  softBlue: "#243F58",
  input: "#24364A",
  danger: "#FF9CA5",
};

type ThemeContextType = {
  theme: ThemeMode;
  colors: typeof lightColors;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(
  undefined
);

const THEME_STORAGE_KEY = "mindcare_theme";

export function ThemeProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme();

  const [theme, setThemeState] = useState<ThemeMode>(
    systemScheme === "dark" ? "dark" : "light"
  );

  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    async function loadTheme() {
      try {
        const savedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY);

        if (savedTheme === "light" || savedTheme === "dark") {
          setThemeState(savedTheme);
        }
      } catch (error) {
        console.log("Gagal memuat tema:", error);
      } finally {
        setLoaded(true);
      }
    }

    loadTheme();
  }, []);

  useEffect(() => {
  if (!loaded) return;

  AsyncStorage.setItem(THEME_STORAGE_KEY, theme).catch((error) => {
    console.log("Gagal menyimpan tema:", error);
  });
}, [theme, loaded]);

  function setTheme(mode: ThemeMode) {
    setThemeState(mode);
  }

  function toggleTheme() {
    setThemeState((previous) =>
      previous === "light" ? "dark" : "light"
    );
  }

  const colors = theme === "dark" ? darkColors : lightColors;

  return (
    <ThemeContext.Provider
      value={{ theme, colors, toggleTheme, setTheme }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme harus digunakan di dalam ThemeProvider.");
  }

  return context;
}
