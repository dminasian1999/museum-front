import React from 'react';
import { Box, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import {navItems} from "../../utils/constants";

const DesktopNavigation = () => {
    return (
        <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", ml: 2 }}>
            {navItems.map((item) => (
                <Link
                    key={item.route}
                    to={`/${item.route}`}
                    style={{ textDecoration: "none", color: "inherit" }}
                >
                    <Typography
                        variant="h6"
                        sx={{
                            mx: 2,
                            fontWeight: "bold",
                            cursor: "pointer",
                            "&:hover": { color: "orange" },
                        }}
                    >
                        {item.title}
                    </Typography>
                </Link>
            ))}
        </Box>
    );
};

export default DesktopNavigation;
