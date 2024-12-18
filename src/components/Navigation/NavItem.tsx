import React from 'react';
import { Link } from 'react-router-dom';
import {Box, MenuItem, Typography} from '@mui/material';

interface NavItemProps {
    title: string;
    route: string;
    icon?: React.ReactNode;  // Optional icon
}

const NavItem: React.FC<NavItemProps> = ({ title, route, icon }) => {
    return (
        <MenuItem sx={{ justifyContent: 'center', '&:hover': { color: 'primary.main' } }}>
            <Link to={`/${route}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                {icon && <Box sx={{ mr: 1 }}>{icon}</Box>}
                <Typography variant="h6">{title}</Typography>
            </Link>
        </MenuItem>
    );
};

export default NavItem;
