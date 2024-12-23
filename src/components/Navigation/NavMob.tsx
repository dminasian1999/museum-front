import React, {useContext} from 'react';
import {
    Box,
    Drawer,
    IconButton,
    List,
    ListItem,
    ListItemButton,
    ListItemText,
    Menu,
    MenuItem,
    Typography
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import {navItems} from "../../utils/constants";
import logo from "../../icons/logo.png";
import {useNavigate} from "react-router-dom";
import NavActions from "./NavActions";
import {MuzContext} from "../../utils/context";
import ThemeToggle from './ThemeToggle';
import NavSearch from './NavSearch';

const NavMob = () => {
    const nav = useNavigate();
    // const [open, setOpen] = React.useState(false);
    const {isMobileNavOpen,setIsMobileNavOpen} = useContext(MuzContext)
    const toggleDrawer = (newOpen: boolean) => () => {
        setIsMobileNavOpen(newOpen);
    };
    const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(null);

    const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorElNav(event.currentTarget);
    };


    const handleCloseNavMenu = () => {
        setAnchorElNav(null);
    };
    return (
        <>
            {/* MOBILE */}
            <Box sx={{flexGrow: 1, display: {xs: 'flex', md: 'none'}}}>
                <IconButton
                    size="large"
                    color="inherit"
                    aria-label="open drawer"
                    edge="start"
                    onClick={toggleDrawer(true)}
                    sx={{mr: 2, display: {md: "none"}}}
                >
                    <MenuIcon/>
                </IconButton>
                <Drawer  open={isMobileNavOpen} onClose={toggleDrawer(false)}>

                    <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
                        <IconButton sx={{display: {xs: 'flex', md: 'none'}, mr: 1}} href={"/home"}>
                            <img height={50} src={logo} alt="Museum"/>
                        </IconButton>
                    <List>
                        {/*<NavActions/>*/}
                        {navItems.map((item) => (

                            <ListItem key={item.title} disablePadding>

                                <ListItemButton
                                    onClick={() => {
                                        nav(item.route)
                                        handleCloseNavMenu();
                                    }}
                                >
                                    <ListItemText className={"text-center"} primary={item.title}/>
                                    {/*<Typography variant={"button"}> {item.title}</Typography>*/}
                                </ListItemButton>
                            </ListItem>
                        ))}
                    </List>
                    </Box>
                </Drawer>

            </Box>
            <IconButton sx={{display: {xs: 'flex', md: 'none'}, mr: 1}} href={"/home"}>
                <img height={50} src={logo} alt="Museum"/>
            </IconButton>

        </>
    );
};

export default NavMob;
