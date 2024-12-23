import React, {useContext, useState} from 'react';
import {Box, Button, IconButton, ListItemIcon, Menu, MenuItem, Tooltip} from "@mui/material";
import {AccountCircle, Login, Logout, Person, Settings} from "@mui/icons-material";
import {useAppDispatch, useAppSelector} from "../../app/hooks";
import {useNavigate} from "react-router-dom";
import {deleteUser} from "../../features/slices/userSlice";
import {deleteToken} from "../../features/slices/tokenSlice";
import MuiModal from "../ModalMui";
import {MuzContext} from "../../utils/context";

// const NavActions = ({changeMode}: { changeMode: () => void }) => {
const NavActions = () => {
    const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(null);
    const nav = useNavigate();
    const dispatch = useAppDispatch();
    const {darkMode, setDarkMode} = useContext(MuzContext)
    const {isMobileNavOpen, setIsMobileNavOpen} = useContext(MuzContext)

    const token = useAppSelector(state => state.token);
    const [modalData, setModalData] = useState({
        isOpen: false,
        title: "",
        message: "",
        onConfirm: () => {
        },
        onCancel: () => {
        },
    });

    const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorElUser(event.currentTarget);
    };
    const handleCloseUserMenu = () => {
        setAnchorElUser(null);
    };
    const handleClickLogout = () => {
        handleCloseUserMenu()
        setModalData({
            isOpen: true,
            title: "Logout Confirmation",
            message: "Are you sure you want to log out?",
            onConfirm: async () => {
                dispatch(deleteUser());
                dispatch(deleteToken());
                setModalData({...modalData, isOpen: false});
            },
            onCancel: () => {
                setModalData({...modalData, isOpen: false});
            },
        });
    };


    return (
        // <Box sx={{flexGrow: 0, display: {xs: "none", md: "flex"}, gap: 1}}>

        <Box sx={{flexGrow: 0, display: 'flex', justifyContent: "center", gap: 1}}>
            {token ? (
                    <Box>
                        <Tooltip title="Open settings">


                            <IconButton sx={{p: 0}}
                                        size="large"
                                        aria-label="account of current user"
                                        aria-controls="menu-appbar"
                                        aria-haspopup="true"
                                        onClick={handleOpenUserMenu}
                                        color="inherit"
                            >


                                <AccountCircle fontSize={"large"} color={"error"}/>
                            </IconButton>

                        </Tooltip>
                        <Menu
                            sx={{mt: '45px'}}
                            id="menu-appbar"
                            anchorEl={anchorElUser}
                            anchorOrigin={{
                                vertical: 'top',
                                horizontal: 'right',
                            }}
                            keepMounted
                            transformOrigin={{
                                vertical: 'top',
                                horizontal: 'right',
                            }}
                            open={Boolean(anchorElUser)}
                            onClose={handleCloseUserMenu}
                        >
                            <MenuItem onClick={() => {
                                nav("/profile");
                                handleCloseUserMenu();
                            }}>
                                <ListItemIcon>
                                    <Person fontSize="small"/>
                                </ListItemIcon>
                                Account
                            </MenuItem>
                            <MenuItem onClick={() => {
                                nav("/profile");
                                handleCloseUserMenu();
                            }}> <ListItemIcon>
                                <Settings fontSize="small"/>
                            </ListItemIcon>
                                Settings
                            </MenuItem>
                            <MenuItem onClick={handleClickLogout}>
                                <ListItemIcon>
                                    <Logout fontSize="small"/>
                                </ListItemIcon>
                                Logout
                            </MenuItem>
                        </Menu>
                    </Box>) :
                (
                    <><Box sx={{display: {xs: "none", md: "flex"}, gap: 1}}>
                        <Button
                            variant="outlined"
                            color="error"
                            onClick={() => nav("/login")}
                        >
                            Login
                        </Button>
                        <Button
                            variant="contained"
                            color="error"
                            onClick={() => nav("/register")}
                        >
                            Sign Up
                        </Button>
                    </Box><IconButton
                        color={"error"}
                        sx={{display: {xs: "flex", md: "none"}}}
                        size="large"
                        onClick={() => nav("/login")}>
                        <Login/>
                    </IconButton></>

                )
            }

            <MuiModal
                isOpen={modalData.isOpen}
                title={modalData.title}
                message={modalData.message}
                onConfirm={modalData.onConfirm}
                onCancel={modalData.onCancel}
            />
        </Box>
    )
        ;
};

export default NavActions;
