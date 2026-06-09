"use client";

import { useThemeStore } from "@/store/useThemeStore";
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import { useEffect } from "react";

const ThemeSync = ({ children }: { children: React.ReactNode }) => {
  const { theme } = useThemeStore();
  const { setTheme } = useTheme();

  useEffect(() => {
    setTheme(theme);
  }, [theme, setTheme]);

  return <>{children}</>;
};

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <NextThemesProvider
      attribute="class"
      enableSystem
      defaultTheme="dark"
      disableTransitionOnChange>
      <ThemeSync>{children}</ThemeSync>
    </NextThemesProvider>
  );
};
