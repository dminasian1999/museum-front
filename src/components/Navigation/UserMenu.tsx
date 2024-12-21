import React, {useContext, useState} from 'react';
import {Avatar, Box, Button, IconButton} from "@mui/material";
import {useNavigate} from "react-router-dom";
import {deleteUser} from "../../features/slices/userSlice";
import {deleteToken} from "../../features/slices/tokenSlice";
import {useAppDispatch, useAppSelector} from "../../app/hooks";
import MuiModal from "../ModalMui";
import {MuzContext} from "../../utils/context";
import LogoutConfirmationModal from './LogoutConfirmationModal';

interface UserMenuProps {
    // user: { firstName?: string };
    // token: string | null;
    // anchorElUser: HTMLElement | null;
    // handleOpenUserMenu: (event: React.MouseEvent<HTMLElement>) => void;
    // handleCloseUserMenu: () => void;
    // handleClickLogout: () => void;
}
const UserMenu: React.FC<UserMenuProps> = () => {
    const token = useAppSelector(state => state.token);
    const { isUserManu, setIsUserManu } = useContext(MuzContext);
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const user = useAppSelector((state) => state.user.profile);
    const [modalData, setModalData] = useState({
        isOpen: false,
        title: "",
        message: "",
        onConfirm: () => {},
        onCancel: () => {},
    });
    const [isModalOpen, setModalOpen] = useState(false);

    const openModal = () => setModalOpen(true);
    const closeModal = () => setModalOpen(false);
    const handleClickLogout = () => {
        // setModalData({
        //     isOpen: true,
        //     title: "Logout Confirmation",
        //     message: "Are you sure you want to log out?",
        //     onConfirm:  () => {
        //         // dispatch(deleteUser());
        //         // dispatch(deleteToken());
        //         // setIsUserManu(false);
        //
        //         // setModalData({ ...modalData, isOpen: false });
        //         // navigate(-1); // Redirect after logout
        //     },
        //     onCancel: () => {
        //         setModalData({ ...modalData, isOpen: false });
        //     },
        // });
        setModalOpen(true)
    };


    const handleClickSettings = () => {
        navigate("/settings");
    };

    return (
        <>
            <LogoutConfirmationModal open={isModalOpen} onCancel={closeModal} />

            {/*<MuiModal*/}
            {/*    isOpen={modalData.isOpen}*/}
            {/*    title={modalData.title}*/}
            {/*    message={modalData.message}*/}
            {/*    onConfirm={modalData.onConfirm}*/}
            {/*    onCancel={modalData.onCancel}*/}
            {/*/>*/}
            {token ? (
                <Box sx={{ flexGrow: 0, ml: 2, display: { xs: "none", md: "block" } }}>
                    <IconButton
                        onClick={() => setIsUserManu(!isUserManu)}
                        sx={{ p: 0, cursor: "pointer" }}
                    >
                        <Avatar
                            alt={user?.firstName || "Profile"}
                            sx={{ bgcolor: "transparent", color: "error.main" }}
                        />
                    </IconButton>
                    {isUserManu && (
                        <Box
                            sx={{
                                position: "absolute",
                                top: 64,
                                right: 0,
                                bgcolor: "background.paper",
                                boxShadow: 1,
                                borderRadius: 1,
                                p: 1,
                            }}

                            onMouseLeave={() => setIsUserManu(!isUserManu)}
                        >
                            <Button
                                fullWidth
                                onClick={() => {
                                    navigate("/profile");
                                    setIsUserManu(false);
                                }}
                            >
                                My Account
                            </Button>
                            <Button fullWidth onClick={handleClickSettings}>Settings</Button>
                            <Button color={"error"} fullWidth onClick={handleClickLogout}>
                                Logout
                            </Button>
                        </Box>
                    )}
                </Box>
            ) : (
                <Box sx={{ display: { xs: "none", md: "flex" }, gap: 1, py: 2 }}>
                    <Button
                        variant="outlined"
                        color="error"
                        onClick={() => navigate("/login")}
                    >
                        Login
                    </Button>
                    <Button
                        variant="contained"
                        color="error"
                        onClick={() => navigate("/register")}
                    >
                        Sign Up
                    </Button>
                </Box>
            )}
        </>
    );
};

export default UserMenu;
