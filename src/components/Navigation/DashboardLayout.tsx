import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    AppBar,
    Box,
    CssBaseline,
    Divider,
    Drawer,
    IconButton,
    Toolbar,
    Typography,
    ThemeProvider,
    createTheme,
    Button,
    Avatar,
    Tooltip,
    MenuItem,
    Container,
    Slide,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import SearchIcon from '@mui/icons-material/Search';
import SearchModal from '../Search/SearchModal';
import ScrollTopButton from './ScrollTopButton';
import Navigation from './Navigation';
import {useAppDispatch, useAppSelector} from "../../app/hooks";
import {deleteUser} from "../../features/slices/userSlice";
import {deleteToken} from "../../features/slices/tokenSlice";

const drawerWidth = 220;

interface DashboardLayoutProps {
    children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const token = useAppSelector((state) => state.token);
    const user = useAppSelector((state) => state.user.profile);

    const [mobileOpen, setMobileOpen] = useState(false);
    const [themeMode, setThemeMode] = useState<"light" | "dark">("light");
    const [searchQuery, setSearchQuery] = useState("");
    const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
    const [anchorElUser, setAnchorElUser] = useState<null | HTMLElement>(null);
    const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false);
    const [showAppBar, setShowAppBar] = useState(true);
    const [lastScrollPos, setLastScrollPos] = useState(0);

    const theme = createTheme({
        palette: {
            mode: themeMode,
            ...(themeMode === "dark" && {
                background: {
                    default: "#121212",
                    paper: "#1e1e1e",
                },
            }),
        },
    });

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollPos = window.scrollY;
            setShowAppBar(currentScrollPos < lastScrollPos);
            setLastScrollPos(currentScrollPos);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [lastScrollPos]);

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const toggleTheme = () => setThemeMode((prev) => (prev === "light" ? "dark" : "light"));

    const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => setAnchorElUser(event.currentTarget);
    const handleCloseUserMenu = () => setAnchorElUser(null);

    const handleClickLogout = () => setLogoutConfirmOpen(true);
    const confirmLogout = () => {
        dispatch(deleteUser());
        dispatch(deleteToken());
        setLogoutConfirmOpen(false);
        handleCloseUserMenu();
    };
    const cancelLogout = () => setLogoutConfirmOpen(false);

    const drawer = (
        <Box sx={{ textAlign: 'center' }}>
            <Box sx={{ my: 2 }}>
                <Link to="/home" style={{ textDecoration: "none", display: "inline-flex" }}>
                    {/*<img height={50} src={default} alt="Museum" style={{ objectFit: "contain" }} />*/}
                </Link>
            </Box>
            <Divider />
            {/*<Navigation onLinkClick={() => setMobileOpen(false)} />*/}
            <Divider sx={{ my: 2 }} />
            {token ? (
                <Box sx={{ pb: 2 }}>
                    <Button fullWidth onClick={() => navigate("/profile")}>My Account</Button>
                    <Button fullWidth onClick={() => setLogoutConfirmOpen(true)}>Logout</Button>
                </Box>
            ) : (
                <Box sx={{ pb: 2 }}>
                    <Button variant="outlined" color="error" fullWidth sx={{ mb: 1 }} onClick={() => navigate("/login")}>
                        Login
                    </Button>
                    <Button variant="contained" color="error" fullWidth onClick={() => navigate("/register")}>
                        Sign Up
                    </Button>
                </Box>
            )}
        </Box>
    );

    return (
        // <ThemeProvider theme={theme}>
        //     <CssBaseline />
        //     <Slide appear={false} direction="down" in={showAppBar}>
        //         <AppBar
        //             position="fixed"
        //             enableColorOnDark
        //             sx={{
        //                 bgcolor: "background.paper",
        //                 color: "text.primary",
        //                 borderBottom: "1px solid",
        //                 borderColor: "divider",
        //                 zIndex: (theme) => theme.zIndex.drawer + 1,
        //             }}
        //         >
        //             <Container maxWidth="xl">
        //                 <Toolbar sx={{ display: "flex", alignItems: "center" }}>
        //                     <IconButton
        //                         color="inherit"
        //                         aria-label="open drawer"
        //                         edge="start"
        //                         onClick={handleDrawerToggle}
        //                         sx={{ mr: 2, display: { md: "none" } }}
        //                     >
        //                         <MenuIcon />
        //                     </IconButton>
        //                     <Typography variant="h6" noWrap sx={{ display: { xs: 'block', md: 'none' } }}>
        //                         Museum
        //                     </Typography>
        //                     <Box sx={{ flexGrow: 1 }} />
        //                     <IconButton onClick={() => setIsSearchModalOpen(true)} sx={{ color: "error.main", cursor: "pointer" }}>
        //                         <SearchIcon />
        //                     </IconButton>
        //                     <IconButton onClick={toggleTheme} sx={{ color: "error.main", ml: 2 }}>
        //                         <DarkModeIcon />
        //                     </IconButton>
        //                     {token ? (
        //                         <Box sx={{ flexGrow: 0, ml: 2 }}>
        //                             <Tooltip title="My Profile">
        //                                 <IconButton onClick={handleOpenUserMenu} sx={{ p: 0, cursor: "pointer" }}>
        //                                     <Avatar alt={user?.firstName || "Profile"} sx={{ bgcolor: "secondary.light", color: "error.main" }} />
        //                                 </IconButton>
        //                             </Tooltip>
        //                             {anchorElUser && (
        //                                 <Box
        //                                     sx={{
        //                                         position: "absolute",
        //                                         top: 64,
        //                                         right: 0,
        //                                         bgcolor: "background.paper",
        //                                         boxShadow: 1,
        //                                         borderRadius: 1,
        //                                         p: 1,
        //                                     }}
        //                                     onMouseLeave={handleCloseUserMenu}
        //                                 >
        //                                     <Button fullWidth onClick={() => { navigate("/profile"); handleCloseUserMenu(); }}>
        //                                         My Account
        //                                     </Button>
        //                                     <Button fullWidth onClick={handleClickLogout}>Logout</Button>
        //                                 </Box>
        //                             )}
        //                         </Box>
        //                     ) : (
        //                         <Box sx={{ display: "flex", gap: 1, ml: 2 }}>
        //                             <Button variant="outlined" color="error" onClick={() => navigate("/login")}>
        //                                 Login
        //                             </Button>
        //                             <Button variant="contained" color="error" onClick={() => navigate("/register")}>
        //                                 Sign Up
        //                             </Button>
        //                         </Box>
        //                     )}
        //                 </Toolbar>
        //             </Container>
        //         </AppBar>
        //     </Slide>
        //     <Box sx={{ display: "flex" }}>
        //         <Drawer
        //             variant="permanent"
        //             sx={{
        //                 display: { xs: "none", md: "block" },
        //                 "& .MuiDrawer-paper": { width: drawerWidth, boxSizing: "border-box" },
        //             }}
        //             open
        //         >
        //             {drawer}
        //         </Drawer>
        //         <Drawer
        //             variant="temporary"
        //             open={mobileOpen}
        //             onClose={handleDrawerToggle}
        //             ModalProps={{ keepMounted: true }}
        //             sx={{
        //                 display: { xs: "block", md: "none" },
        //                 "& .MuiDrawer-paper": { width: drawerWidth },
        //             }}
        //         >
        //             {drawer}
        //         </Drawer>
        //         <Box component="main" sx={{ flexGrow: 1, p: 3, mt: { xs: 8, md: 0 }, ml: { md: `${drawerWidth}px` } }}>
        //             <Toolbar />
        //             {children}
        //         </Box>
        //     </Box>
        //     <LogoutConfirmationModal open={logoutConfirmOpen} onConfirm={confirmLogout} onCancel={cancelLogout} />
        //     <SearchModal open={isSearchModalOpen} searchQuery={searchQuery} onClose={() => setIsSearchModalOpen(false)} onChange={setSearchQuery} onSubmit={() => {}} />
        //     <ScrollTopButton />
        // </ThemeProvider>
        <div></div>
    );
};

export default DashboardLayout;
