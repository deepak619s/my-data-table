"use client";

import React, { useMemo, useState } from "react";
import {
  ThemeProvider as MUIThemeProvider,
  createTheme,
  CssBaseline,
  IconButton,
  Box,
} from "@mui/material";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import { saveToLocal, loadFromLocal } from "../utils/localStorage";

export default function ThemeToggleProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const savedMode =
    typeof window !== "undefined"
      ? loadFromLocal<"light" | "dark">("theme", "light")
      : "light";

  const [mode, setMode] = useState<"light" | "dark">(savedMode);

  const theme = useMemo(
    () =>
      createTheme({
        palette: { mode },
        components: {
          MuiTableCell: {
            styleOverrides: {
              root: { paddingTop: 8, paddingBottom: 8 },
            },
          },
        },
      }),
    [mode]
  );

  const toggleMode = () => {
    const next = mode === "light" ? "dark" : "light";
    setMode(next);
    saveToLocal("theme", next);
  };

  return (
    <MUIThemeProvider theme={theme}>
      <CssBaseline />
      {children}
      {/* Theme toggle button */}
      <Box sx={{ position: "fixed", right: 8, top: 8, zIndex: 1300 }}>
        <IconButton onClick={toggleMode} size="small" aria-label="toggle theme">
          {mode === "light" ? <Brightness4Icon /> : <Brightness7Icon />}
        </IconButton>
      </Box>
    </MUIThemeProvider>
  );
}
