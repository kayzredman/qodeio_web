"use client";

import { useEffect } from "react";
import { currentTheme, updateFavicons } from "../lib/theme";

// The inline script in layout.tsx applies a saved theme before paint; this keeps the favicons in step.
export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    updateFavicons(currentTheme());
  }, []);

  return <>{children}</>;
}
