import React from 'react';
import {Link} from 'react-router-dom';
import {Typography} from '@mui/material';

interface NavItemProps {
    title: string;
    route: string;
}

const NavItem: React.FC<NavItemProps> = ({ title, route }) => {
    return (
        <Link
            key={route}
            to={`/${route}`}
            style={{ textDecoration: "none", color: "inherit" }}
        >
            <Typography
                variant="h6"
                sx={{
                    mx: 2,
                    fontWeight: "bold",
                    cursor: "pointer",
                    "&:hover": { color: "orange" },
                }}
            >
                {title}
            </Typography>
        </Link>
    );
};

export default NavItem;
