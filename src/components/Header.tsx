"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import InputBase from "@mui/material/InputBase";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import SearchIcon from "@mui/icons-material/Search";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { styled } from "@mui/material/styles";
import { useSearchStore } from "@/store/search";
import { useTasks } from "@/hooks/useTasks";
import { useColorMode } from "@/providers/ThemeProvider";

const SearchBox = styled("div")(({ theme }) => ({
  position: "relative",
  display: "flex",
  alignItems: "center",
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: 8,
  padding: "4px 12px",
  width: 220,
  backgroundColor: theme.palette.background.paper,
  [theme.breakpoints.down("sm")]: {
    width: 140,
    padding: "3px 8px",
  },
}));

export default function Header() {
  const setQuery = useSearchStore((s) => s.setQuery);
  const [value, setValue] = useState("");
  const { data } = useTasks();
  const { mode, toggleMode } = useColorMode();

  const totalTasks = useMemo(
    () => data?.pages.reduce((sum, p) => sum + p.data.length, 0) ?? 0,
    [data],
  );

  const debounce = useCallback(() => {
    const id = setTimeout(() => setQuery(value), 350);
    return () => clearTimeout(id);
  }, [value, setQuery]);

  useEffect(debounce, [debounce]);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={(theme) => ({
        bgcolor: theme.palette.background.paper,
        color: theme.palette.text.primary,
        borderBottom: "1px solid",
        borderColor: theme.palette.divider,
      })}
    >
      <Toolbar sx={{ alignItems: "center", gap: { xs: 1, sm: 1.5 } }}>
        
        <Box sx={{
          width: { xs: 28, sm: 38 }, height: { xs: 28, sm: 38 }, bgcolor: "primary.main",
          borderRadius: { xs: 1.5, sm: 2 }, display: "grid", gridTemplateColumns: "1fr 1fr 1fr",
          gap: { xs: "3px", sm: "4px" }, p: { xs: "5px", sm: "7px" }, mr: { xs: 0.5, sm: 1 }, flexShrink: 0,
          transform: "rotate(-90deg)"
        }}>
          <Box sx={{ bgcolor: "#fff", borderRadius: 0.5, gridRow: "span 2" }} />
          <Box sx={{ bgcolor: "rgba(255,255,255,0.65)", borderRadius: 0.5 }} />
          <Box sx={{ bgcolor: "rgba(255,255,255,0.85)", borderRadius: 0.5, gridRow: "span 2" }} />
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
            lineHeight: 1,
            gap: 1
          }}
        >

          <Box sx={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 800,
                letterSpacing: 1.3,
                fontSize: { xs: "0.75rem", sm: "1rem" },
                lineHeight: 1.2,
              }}
            >
              M3AARF KANBAN
            </Typography>
            <Typography
              variant="caption"
              sx={(theme) => ({
                fontWeight: 500,
                letterSpacing: 0.5,
                fontSize: { xs: "0.7rem", sm: "0.8rem" },
                color:
                  theme.palette.mode === "dark"
                    ? "rgba(148,163,184,0.7)"
                    : "rgba(15,23,42,0.45)",
                lineHeight: 1,
              })}
            >
              Frontend Assessment
            </Typography>
          </Box>
          
          <Typography
            variant="caption"
            sx={{
              color: "text.secondary",
              fontSize: { xs: "0.6rem", sm: "0.7rem" },
              marginTop: "-2px",
            }}
          >
            {totalTasks} tasks
          </Typography>
        </Box>

        <Box sx={{ flexGrow: 1 }} />
        <IconButton
          color="inherit"
          onClick={toggleMode}
          aria-label="Toggle dark mode"
          sx={{ mr: { xs: 0.5, sm: 1 } }}
        >
          {mode === "dark" ? (
            <LightModeIcon fontSize="small" />
          ) : (
            <DarkModeIcon fontSize="small" />
          )}
        </IconButton>
        <SearchBox>
          <SearchIcon
            sx={(theme) => ({
              color: theme.palette.text.secondary,
              fontSize: { xs: 15, sm: 18 },
              mr: 0.5,
            })}
          />
          <InputBase
            placeholder="Search tasks..."
            value={value}
            onChange={(e) => setValue(e.target.value)}
            sx={{ fontSize: { xs: "0.75rem", sm: "0.85rem" }, flex: 1 }}
          />
        </SearchBox>
      </Toolbar>
    </AppBar>
  );
}
