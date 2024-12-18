import React, {useState} from 'react';
import {Avatar, Box, Button, IconButton} from "@mui/material";
import {useNavigate} from "react-router-dom";
import {deleteUser} from "../../features/slices/userSlice";
import {deleteToken} from "../../features/slices/tokenSlice";
import {useAppDispatch, useAppSelector} from "../../app/hooks";
import MuiModal from "../ModalMui";

interface UserMenuProps {
    // user: { firstName?: string };
    // token: string | null;
    anchorElUser: HTMLElement | null;
    handleOpenUserMenu: (event: React.MouseEvent<HTMLElement>) => void;
    handleCloseUserMenu: () => void;
    // handleClickLogout: () => void;
}

const UserMenu: React.FC<UserMenuProps> = ({
                                               // user,
                                               // token,
                                               anchorElUser,
                                               handleOpenUserMenu,
                                               handleCloseUserMenu,
                                               // handleClickLgout,
                                           }) => {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const token = useAppSelector((state) => state.token);
    const user = useAppSelector((state) => state.user.profile);
    const [modalData, setModalData] = useState({
        isOpen: false,
        title: "",
        message: "",
        onConfirm: () => {
        },
        onCancel: () => {
        },
    });

    const handleClickLogout = async () => {
        setModalData({
            isOpen: true,
            title: "Delete Confirmation",
            message: "Are you sure you want to delete this post?",
            onConfirm: async () => {
                // setLoading(true);
                try {
                    dispatch(deleteUser());
                    dispatch(deleteToken());
                    setModalData({...modalData, isOpen: false});
                    // navigate("/profile");
                } catch {
                    // setErrorMessage("Failed to delete the post");
                } finally {
                    // setLoading(false);
                }
            },
            onCancel: () => {
                setModalData({...modalData, isOpen: false});
            },
        });
    };
    const handleClickSettings=()=>{

    }
    // const handleClickLogout=()=>{
    //     dispatch(deleteUser());
    //     dispatch(deleteToken());
    // }
    return (
        <>
            <MuiModal
                isOpen={modalData.isOpen}
                title={modalData.title}
                message={modalData.message}
                onConfirm={modalData.onConfirm}
                onCancel={modalData.onCancel}/>
            {token ? (
                <Box sx={{ flexGrow: 0, ml: 2, display: { xs: "none", md: "block" } }}>
                        <IconButton onClick={handleOpenUserMenu} sx={{ p: 0, cursor: "pointer" }}>
                            <Avatar
                                alt={user?.firstName || "Profile"}
                                sx={{ bgcolor: "transparent", color: "error.main" }}
                            />
                        </IconButton>
                    {anchorElUser && (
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
                            onMouseLeave={handleCloseUserMenu}
                        >
                            <Button
                                fullWidth
                                onClick={() => {
                                    navigate("/profile");
                                    handleCloseUserMenu();
                                }}
                            >
                                My Account
                            </Button>
                            <Button fullWidth onClick={handleClickSettings}>Settings</Button>
                            <Button color={"error"} fullWidth onClick={handleClickLogout}>Logout</Button>
                        </Box>
                    )}
                </Box>
            ) : (
                <Box  sx={{  display: { xs: "none", md: "flex" }, gap: 1, py: 2 }}>
                    <Button  variant="outlined" color="error" onClick={() => navigate("/login")}>
                        Login
                    </Button>
                    <Button  variant="contained" color="error" onClick={() => navigate("/register")}>
                        Sign Up
                    </Button>

                </Box>
                //     <div className={`d-flex d-xs-none py-2 gap-2 justify-content-center align-items-center  `} >
                //         <div className="btn btn-danger"
                //              onClick={() => navigate("/login")}
                //         >
                //             {`Login`}
                //         </div>
                //         <div className="btn btn-outline-danger"
                //              onClick={() => navigate("/register")}
                //         >
                //             {`Sign Up`}
                //         </div>
                //     </div>
            )}
        </>
    );
};

export default UserMenu;
