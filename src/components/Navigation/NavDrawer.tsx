import React from 'react';
import {Box, Button, Divider, Drawer, MenuItem} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../icons/logo.png";
import {navItems} from "../../utils/constants";

interface NavDrawerProps {
    mobileOpen: boolean;
    handleDrawerToggle: () => void;
    token: string | null;
    logout: () => void;
}

const drawerWidth = 240;

const NavDrawer: React.FC<NavDrawerProps> = ({ mobileOpen, handleDrawerToggle, token, logout }) => {
    const navigate = useNavigate();

    const drawer = (
        <Box
            onClick={handleDrawerToggle}
            sx={{ textAlign: "center", height: "100%", display: "flex", flexDirection: "column" }}
        >
            <Box sx={{ my: 2 }}>
                <Link to="/home" style={{ textDecoration: "none", display: "inline-flex" }}>
                    <img height={50} src={logo} alt="Museum" style={{ objectFit: "contain" }} />
                </Link>
            </Box>
            <Divider />
            <Box sx={{ mt: 2 }}>
                {navItems.map((item) => (
                    <MenuItem
                        key={item.route}
                        onClick={() => navigate(`/${item.route}`)}
                        sx={{ justifyContent: "center" }}
                    >
                        {item.title}
                    </MenuItem>
                ))}
            </Box>
            <Divider sx={{ my: 2 }} />
            {token ? (
                <Box sx={{ mt: "auto", pb: 2 }}>
                    <Button fullWidth onClick={() => navigate("/profile")}>
                        My Account
                    </Button>
                    <Button fullWidth onClick={logout}>Logout</Button>
                </Box>
            ) : (
                <Box sx={{ mt: "auto", pb: 2 }}>
                    <Button
                        variant="outlined"
                        color="error"
                        fullWidth
                        sx={{ mb: 1 }}
                        onClick={() => navigate("/login")}
                    >
                        Login
                    </Button>
                    <Button
                        variant="contained"
                        color="error"
                        fullWidth
                        onClick={() => navigate("/register")}
                    >
                        Sign Up
                    </Button>
                </Box>
            )}
        </Box>
    );

    return (
        <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{ keepMounted: true }}
            sx={{
                display: { xs: "block", md: "none" },
                "& .MuiDrawer-paper": { width: drawerWidth },
            }}
        >
            {drawer}
        </Drawer>
    );
};

export default NavDrawer;
