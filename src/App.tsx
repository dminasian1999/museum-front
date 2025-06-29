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
        searchPost('dateFrom', true, {}).then(setSearchResults).catch(console.error);
    }, []);

    return (
        <div className="container-fluid p-0 m-0 ">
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
