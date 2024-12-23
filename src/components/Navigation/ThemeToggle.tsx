import React, {useContext} from 'react';
import {IconButton} from "@mui/material";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import {MuzContext} from "../../utils/context";


const ThemeToggle = () => {


    const {darkMode, setDarkMode} = useContext(MuzContext)

    return (
        <IconButton color={"error"} onClick={() => setDarkMode(!darkMode)}>
            <DarkModeIcon/>
        </IconButton>
    )
}

export default ThemeToggle;
