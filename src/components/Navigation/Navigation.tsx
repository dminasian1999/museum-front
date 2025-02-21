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
    Typography,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";

import {deleteUser} from "../../features/slices/userSlice";
import {deleteToken} from "../../features/slices/tokenSlice";
import ScrollTopButton from "./ScrollTopButton";
import NavDrawer from "./NavDrawer";
import UserMenu from "./UserMenu";
import ThemeToggle from "./ThemeToggle";
import {useAppDispatch, useAppSelector} from "../../app/hooks";
import {logoBrand, navItems} from "../../utils/constants";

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
                    }}>
                    <Container maxWidth="xl">
                        <Toolbar sx={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
                            <Box sx={{display: "flex", alignItems: "center"}}>
                                {/* Mobile Menu Button */}
                                <IconButton
                                    color="inherit"
                                    aria-label="open drawer"
                                    edge="start"
                                    onClick={handleDrawerToggle}
                                    sx={{mr: 2, display: {md: "none"}}}>
                                    <MenuIcon/>
                                </IconButton>
                                <Link to="/home" style={{textDecoration: "none", display: "flex"}}>
                                    <img height={50} src={logoBrand} alt="Museum"/>
                                </Link>
                            </Box>
                            {/*<DesktopNavigation/>*/}
                            <Box sx={{display: {xs: "none", md: "flex"}, alignItems: "center"}}>
                                {navItems.map((item) => (
                                    <Link
                                        key={item.route}
                                        to={`/${item.route}`}
                                        style={{textDecoration: "none", color: "inherit"}}
                                    >
                                        <Typography
                                            variant="h5"
                                            sx={{
                                                mx: 2,
                                                fontWeight: "bold",
                                                cursor: "pointer",
                                                "&:hover": {color: "orange"},
                                            }}
                                        >
                                            {item.title}
                                        </Typography>
                                    </Link>
                                ))}
                                <Box sx={{display: "flex", alignItems: "center", ml: "auto"}}>
                                    <Box sx={{flexGrow: 1, display: {xs: "none", md: "flex"}, alignItems: "center"}}
                                         onClick={() => {
                                             navigate(`/blog`);
                                         }}>
                                        <SearchIcon sx={{color: "error.main", cursor: "pointer"}}/>
                                    </Box>
                                    <IconButton sx={{color: "error.main", display: {xs: "flex", md: "none"}, ml: 2}}
                                                onClick={() => {
                                                    navigate(`/blog`)
                                                }}>
                                        <SearchIcon/>
                                    </IconButton>
                                    <ThemeToggle toggleTheme={toggleTheme}/>
                                    <UserMenu
                                        anchorElUser={anchorElUser}
                                        handleOpenUserMenu={handleOpenUserMenu}
                                        handleCloseUserMenu={handleCloseUserMenu}/>
                                </Box>

                            </Box>
                            <Box sx={{display: {xs: "flex", md: "none"}, alignItems: "center", ml: "auto"}}>
                                <Box sx={{flexGrow: 1, display: {xs: "none", md: "flex"}, alignItems: "center"}}
                                     onClick={() => {
                                         navigate(`/blog`);
                                     }}>
                                    <SearchIcon sx={{color: "error.main", cursor: "pointer"}}/>
                                </Box>
                                <IconButton sx={{color: "error.main", display: {xs: "flex", md: "none"}, ml: 2}}
                                            onClick={() => {
                                                navigate(`/blog`)
                                            }}>
                                    <SearchIcon/>
                                </IconButton>
                                <ThemeToggle toggleTheme={toggleTheme}/>
                                <UserMenu
                                    anchorElUser={anchorElUser}
                                    handleOpenUserMenu={handleOpenUserMenu}
                                    handleCloseUserMenu={handleCloseUserMenu}/>
                            </Box>

                        </Toolbar>
                    </Container>
                </AppBar>
            </Slide>
            <NavDrawer
                mobileOpen={mobileOpen}
                handleDrawerToggle={handleDrawerToggle}
                token={token}
                logout={handleClickLogout}/>
            <ScrollTopButton/>
        </ThemeProvider>
    );
};

export default Navigation;
