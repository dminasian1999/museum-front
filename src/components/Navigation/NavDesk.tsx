import React from 'react';
import {Box, IconButton, MenuItem, Typography} from "@mui/material";
import {navItems} from "../../utils/constants";
import logo from "../../icons/logo.png";
import {useNavigate} from "react-router-dom";

const NavDesk = () => {
    const nav = useNavigate();

    return (
        <>
            <IconButton sx={{display: {xs: 'none', md: 'flex'}, mr: 1}} href={"/home"}>
                <img height={50} src={logo} alt="Museum"/>
            </IconButton>
            <Box sx={{flexGrow: 1, display: {xs: 'none', md: 'flex'}}}>
                {navItems.map((item) => (
                    <MenuItem className={"bg-transparent fw-bolder"}
                        sx={{
                            color: '#333',
                            '&:hover': {
                                color: '#ef9468',
                            },
                            '&:hover::after': {
                                width: '100%',
                            },
                            '&::after': {
                                content: '""',
                                position: 'absolute',
                                left: 0,
                                bottom: 0,
                                width: '0%',
                                height: '2px',
                                backgroundColor: '#ef9468',
                                transition: 'width 0.3s ease',
                            },
                        }}
                        href={`${item.route}`}
                        key={item.title} onClick={() => {
                        nav(item.route)
                    }}>
                        <Typography className={"fw-bold"} variant={"h5"}>{item.title}</Typography>

                    </MenuItem>
                ))}
            </Box>

        </>
    );
};

export default NavDesk;
