import React, { useContext } from 'react';
import { Box, Button, Divider, Drawer, MenuItem } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../icons/logo.png";
import { navItems } from "../../utils/constants";
import { MuzContext } from "../../utils/context";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { deleteToken } from '../../features/slices/tokenSlice';
import { deleteUser } from '../../features/slices/userSlice';

const drawerWidth = 240;

const NavDrawer = () => {
    const token = useAppSelector(state => state.token);
    const navigate = useNavigate();
    const { isMobileNavOpen, setIsMobileNavOpen } = useContext(MuzContext);
    const dispatch = useAppDispatch();

    const handleLogout = () => {
        dispatch(deleteToken());
        dispatch(deleteUser());
    };

    const drawer = (
        <Box
            onClick={() => setIsMobileNavOpen(false)}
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
                    <Button fullWidth onClick={() => navigate("/profile")}>My Account</Button>
                    <Button fullWidth onClick={handleLogout}>Logout</Button>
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
            open={!isMobileNavOpen}
            onClose={() => setIsMobileNavOpen(true)}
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
