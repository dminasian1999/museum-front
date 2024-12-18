import React, {useEffect, useState} from "react";
import {Link, useLocation, useNavigate} from "react-router-dom";


import {
    AppBar,
    Box,
    Container,
    createTheme,
    CssBaseline,
    IconButton,
    Slide,
    ThemeProvider,
    Toolbar,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";

import {deleteUser} from "../../features/slices/userSlice";
import {deleteToken} from "../../features/slices/tokenSlice";
import SearchModal from "../Search/SearchModal";
import ScrollTopButton from "./ScrollTopButton";
import NavDrawer from "./NavDrawer";
import DesktopNavigation from "./DesktopNavigation";
import UserMenu from "./UserMenu";
import ThemeToggle from "./ThemeToggle";
import {useAppDispatch, useAppSelector} from "../../app/hooks";
import logo from "../../icons/logo.png";

const Navigation = () => {
    const dispatch = useAppDispatch();
    const token = useAppSelector((state) => state.token);
    const user = useAppSelector((state) => state.user.profile);

    const navigate = useNavigate();
    const {pathname} = useLocation();

    // States
    const [mobileOpen, setMobileOpen] = useState(false);
    const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
    // const [searchQuery, setSearchQuery] = useState("");
    const [anchorElUser, setAnchorElUser] = useState<null | HTMLElement>(null);
    const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false);
    const [showAppBar, setShowAppBar] = useState(true);
    const [lastScrollPos, setLastScrollPos] = useState(0);
    const [themeMode, setThemeMode] = useState<"light" | "dark">("light");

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
        window.scrollTo(0, 0);
    }, [pathname]);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollPos = window.scrollY;
            if (currentScrollPos > lastScrollPos + 10) {
                setShowAppBar(false);
            } else if (currentScrollPos < lastScrollPos - 10) {
                setShowAppBar(true);
            }
            setLastScrollPos(currentScrollPos);
        };
        window.addEventListener("scroll", handleScroll, {passive: true});
        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastScrollPos]);

    // Handlers
    const handleDrawerToggle = () => setMobileOpen(!mobileOpen);
    const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) =>
        setAnchorElUser(event.currentTarget);
    const handleCloseUserMenu = () => setAnchorElUser(null);
    const handleClickLogout = () => setLogoutConfirmOpen(true);
    const confirmLogout = () => {
        dispatch(deleteUser());
        dispatch(deleteToken());
        setLogoutConfirmOpen(false);
        handleCloseUserMenu();
    };
    const cancelLogout = () => setLogoutConfirmOpen(false);
    const toggleTheme = () => setThemeMode((prev) => (prev === "light" ? "dark" : "light"));

    return (

        <ThemeProvider theme={theme}>
            <CssBaseline/>
            <Slide appear={false} direction="down" in={showAppBar}>
                <AppBar
                    position="fixed"
                    enableColorOnDark
                    sx={{
                        bgcolor: "background.paper",
                        color: "text.primary",
                        borderBottom: "1px solid",
                        borderColor: "divider",
                        boxShadow: 3,
                    }}
                >
                    <Container maxWidth="xl">
                        <Toolbar sx={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
                            {/* Logo Section */}
                            <Box sx={{display: "flex", alignItems: "center"}}>
                                {/* Mobile Menu Button */}
                                <IconButton
                                    color="inherit"
                                    aria-label="open drawer"
                                    edge="start"
                                    onClick={handleDrawerToggle}
                                    sx={{mr: 2, display: {md: "none"}}}
                                >
                                    <MenuIcon/>
                                </IconButton>

                                {/* Logo */}
                                <Link to="/home" style={{textDecoration: "none", display: "flex"}}>
                                    <img height={50} src={logo} alt="Museum" style={{objectFit: "contain"}}/>
                                </Link>
                            </Box>

                            {/* Desktop Navigation */}
                            <DesktopNavigation/>

                            {/* Search and Utility Section */}
                            <Box sx={{display: "flex", alignItems: "center", ml: "auto"}}

                            >
                                {/* Desktop Search */}

                                <Box onClick={() => {
                                    setIsSearchModalOpen(true);
                                }} sx={{flexGrow: 1, display: {xs: "none", md: "flex"}, alignItems: "center"}}>
                                    <input className="form-control me-2"
                                           type="text"
                                           placeholder="Search for posts..."
                                           aria-label="Search for posts"
                                    />
                                    <SearchIcon sx={{color: "error.main", cursor: "pointer"}}/>

                                </Box>

                                {/* Mobile Search Icon */}
                                <IconButton
                                    onClick={() => {
                                        setIsSearchModalOpen(true);
                                    }}
                                    sx={{color: "error.main", display: {xs: "flex", md: "none"}, ml: 2}}
                                >
                                    <SearchIcon

                                    />
                                </IconButton>

                                <SearchModal
                                    open={isSearchModalOpen}
                                    onClose={() => setIsSearchModalOpen(false)}
                                    // onChange={setSearchQuery}

                                />


                                {/* Dark Mode Toggle */}
                                <ThemeToggle toggleTheme={toggleTheme}/>

                                {/* User/Auth Buttons on Desktop */}
                                <UserMenu
                                    // user={user}
                                    // token={token}
                                    anchorElUser={anchorElUser}
                                    handleOpenUserMenu={handleOpenUserMenu}
                                    handleCloseUserMenu={handleCloseUserMenu}
                                    // handleClickLogout={handleClickLogout}
                                />
                            </Box>
                        </Toolbar>
                    </Container>
                </AppBar>
            </Slide>

            {/* Mobile Navigation Drawer */}
            <NavDrawer
                mobileOpen={mobileOpen}
                handleDrawerToggle={handleDrawerToggle}
                token={token}
                logout={handleClickLogout}
            />

            {/* Logout Confirmation Modal */}
            {/*<LogoutConfirmationModal*/}
            {/*    open={logoutConfirmOpen}*/}
            {/*    onConfirm={confirmLogout}*/}
            {/*    onCancel={cancelLogout}*/}
            {/*/>*/}

            {/*/!* Search Modal for Mobile *!/*/}
            <SearchModal
                open={isSearchModalOpen}
                onClose={() => setIsSearchModalOpen(false)}

            />

            {/* Back to Top Button */}
            <ScrollTopButton/>
        </ThemeProvider>


    );
};

export default Navigation;
