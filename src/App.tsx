import React, {useEffect, useState} from 'react';
import {MuzContext} from "./utils/context";
import {PostT, UserProfile} from "./utils/types";
import Main from "./components/Main";
import Header from "./components/Header";
import {searchPost} from "./features/api/postActions";
import Footer from './components/Footer';

function App() {
    const [commentFocused, setCommentFocused] = useState(false);
    const [members, setMembers] = useState<UserProfile[]>([]);
    const [searchResults, setSearchResults] = useState([] as PostT[]);
    const [filterVertical, setFilterVertical] = useState(false);
    const [isGridView, setIsGridView] = useState(true);
    const [isSideBarOpen, setIsSideBarOpen] = useState(true);
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        let activityTimeout: ReturnType<typeof setTimeout>;
        let interval: ReturnType<typeof setInterval>;

        const handleUserActivity = () => {
            // User is active: reset inactivity timeout and clear polling interval
            clearTimeout(activityTimeout);
            clearInterval(interval);

            // Start a new inactivity timer (5 minutes)
            activityTimeout = setTimeout(() => {
                // User has been inactive for 5 minutes
                // Start polling every 5 minutes
                interval = setInterval(() => {
                    searchPost('dateFrom', true, {})
                        .then(setSearchResults)
                        .catch(console.error);
                }, 300000); // 5 minutes

                // Also trigger once immediately when going inactive
                searchPost('dateFrom', true, {})
                    .then(setSearchResults)
                    .catch(console.error);

            }, 300000); // Wait 5 minutes of inactivity before starting
        };

        // Set up activity listeners
        window.addEventListener("mousemove", handleUserActivity);
        window.addEventListener("keydown", handleUserActivity);
        window.addEventListener("click", handleUserActivity);

        // Trigger initial activity handler on mount
        handleUserActivity();

        // Cleanup on unmount
        return () => {
            clearTimeout(activityTimeout);
            clearInterval(interval);
            window.removeEventListener("mousemove", handleUserActivity);
            window.removeEventListener("keydown", handleUserActivity);
            window.removeEventListener("click", handleUserActivity);
        };
    }, []);

    return (
        <div className="container-fluid p-0 m-0">
            <MuzContext.Provider value={{
                commentFocused, setCommentFocused,
                members, setMembers,
                filterVertical, setFilterVertical,
                isGridView, setIsGridView,
                isSideBarOpen, setIsSideBarOpen,
                isEditing, setIsEditing,
                searchResults, setSearchResults
            }}>
                <Header/>
                <Main/>
            </MuzContext.Provider>
            <Footer/>
        </div>
    );
}

export default App;
