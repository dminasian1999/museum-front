import React, {useState} from 'react';
import {Box} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import SearchModal from "../Search/SearchModal";

const NavSearch = () => {
    const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

    return (
        <><Box sx={{
            flexGrow: 1,
            mr: 1,
            display: {xs: "none", sm:'none', md: "flex"},
            alignItems: "center",
            position: "relative",
        }}
               onClick={() => {
                   setIsSearchModalOpen(true);
               }}>
            <input
                className="form-control"
                type="text"
                placeholder="Search..."
                aria-label="Search for posts"
                style={{
                    paddingRight: "2.5rem", // Leave space for the icon
                }}/>
            <SearchIcon
                sx={{
                    color: "error.main",
                    position: "absolute",
                    right: "10px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    cursor: "pointer",
                }}/>
        </Box>
        <Box sx={{
            flexGrow: 1,

            display: {xs: "flex",  md: "none"},
            alignItems: "center",
            position: "relative",
        }}
               onClick={() => {
                   setIsSearchModalOpen(true);
               }}>
            <SearchIcon
                sx={{
                    color: "error.main",
                    position: "absolute",
                    right: "1px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    cursor: "pointer",
                }}/>
        </Box>
            <SearchModal
                open={isSearchModalOpen}
                onClose={() => setIsSearchModalOpen(false)}/></>
    )
        ;
};

export default NavSearch;
