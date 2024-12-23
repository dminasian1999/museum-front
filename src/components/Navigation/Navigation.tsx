import React, {useContext, useEffect} from "react";
import {useLocation} from "react-router-dom";
import {AppBar, Container, CssBaseline, Fab, Slide, Toolbar, useScrollTrigger, Zoom,} from "@mui/material";
import NavMob from "./NavMob";
import NavDesk from "./NavDesk";
import NavSearch from "./NavSearch";
import NavActions from "./NavActions";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import ScrollToStart from "./ScrollToStart";
import {MuzContext} from "../../utils/context";
import ThemeToggle from "./ThemeToggle";


const Navigation = () => {
    const {pathname} = useLocation();
    const {isMobileNavOpen,setIsMobileNavOpen} = useContext(MuzContext)

    const trigger = useScrollTrigger({ disableHysteresis: false,
        threshold: 100,});    // const {darkMode,setDarkMode} = useContext(MuzContext)
    // const theme = createTheme({
    //     palette: {
    //         mode: darkMode ? "dark" : "light",
    //         ...(darkMode && {
    //             background: {
    //                 default: "#121212",
    //                 paper: "#1e1e1e",
    //             },
    //         }),
    //     },
    // });

    useEffect(() => {
        window.scroll(0, 0);
    }, [pathname]);

    return (
        <>
            <CssBaseline/>
            <Slide appear={false} direction="down" in={!trigger}>
                <AppBar
                    position="fixed"
                    sx={{
                        bgcolor: "background.paper",
                        color: "text.primary",
                        borderBottom: "1px solid",
                        borderColor: "divider",
                        boxShadow: 3,
                    }}
                >
                    <Container maxWidth="xl">
                        <Toolbar
                            disableGutters
                            sx={{display: "flex", alignItems: "center", justifyContent: "space-between"}}
                        >
                            <NavMob/>
                            <NavDesk/>
                            <NavSearch/>
                            {/*<NavActions changeMode={() => setDarkMode(!darkMode)} />*/}
                            <NavActions/>
                             <ThemeToggle/>
                        </Toolbar>
                    </Container>
                </AppBar>
            </Slide>
            <ScrollToStart/>

        </>
        // </ThemeProvider>
    );
};

export default Navigation;
