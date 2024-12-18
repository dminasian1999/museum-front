import React from 'react';
import { Box, IconButton } from "@mui/material";
import DarkModeIcon from "@mui/icons-material/DarkMode";

interface ThemeToggleProps {
    toggleTheme: () => void;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ toggleTheme }) => (
    <Box sx={{ ml: 2 }}>
        <IconButton onClick={toggleTheme} sx={{ color: "error.main" }}>
            <DarkModeIcon />
        </IconButton>
    </Box>
);

export default ThemeToggle;
