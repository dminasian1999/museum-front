import React, {useEffect, useState} from 'react';
import './App.css';
import {MuzContext} from "./utils/context";
import {PostT, UserProfile} from "./utils/types";
import Main from "./components/Main";
import Header from "./components/Header";
import Footer from "./components/Footer";
import {createTheme, responsiveFontSizes, ThemeProvider} from "@mui/material";

function App() {
    const [commentFocused, setCommentFocused] = useState(false);
    // const [posts, setPosts] = useState([] as PostT[]);  // Store posts in the state
    const [members, setMembers] = useState<UserProfile[]>([]);
    const [searchResults, setSearchResults] = useState([] as PostT[]);
    const [filterVertical, setFilterVertical] = useState(false);
    const [isGridView, setIsGridView] = useState(true);
    const [isSideBarOpen, setIsSideBarOpen] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [isUserManu, setIsUserManu] = useState(false);
    const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
    const [darkMode, setDarkMode] = useState(false);

    let theme = createTheme({
        palette: {
            mode: darkMode ? "dark" : "light",
            ...(darkMode && {
                background: {
                    default: "#121212",
                    paper: "#1e1e1e",
                },
            }),
        },
    });
    theme = responsiveFontSizes(theme);


    useEffect(() => {
        // fetchPosts().then(setPosts).catch(console.error);
        // fetchPosts().then(setPosts).catch(console.error);
        // fetchAllUsers().then(setMembers).catch(console.error);
        // fetchPosts().then(searchResults).catch(console.error);
        // searchPost('title', true, {}).then(setSearchResults).catch(console.error);
    }, []);

    return (
        <ThemeProvider theme={theme}>
            <div className="container-fluid">
                <MuzContext.Provider value={{
                    commentFocused, setCommentFocused,
                    members, setMembers,
                    filterVertical, setFilterVertical,
                    isGridView, setIsGridView,
                    isSideBarOpen, setIsSideBarOpen,
                    isEditing, setIsEditing,
                    isUserManu, setIsUserManu,
                    isMobileNavOpen, setIsMobileNavOpen,
                    searchResults, setSearchResults,
                    darkMode, setDarkMode,
                }}>
                    <Header/>
                    <Main/>
                </MuzContext.Provider>

                <Footer/>
            </div>
        </ThemeProvider>

    );
}

export default App;
