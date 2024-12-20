import React from 'react';
import {Box} from "@mui/material";
import {navItems} from "../../utils/constants";
import NavItem from "./NavItem";

const DesktopNavigation = () => {
    return (
        <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", ml: 2 }}>
            {navItems.map((item) => (
                <NavItem key={item.route} route={item.route} title={item.title}/>

            ))}
        </Box>
    );
};

export default DesktopNavigation;
