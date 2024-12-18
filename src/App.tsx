import React, {useEffect, useState} from 'react';
import './App.css';
import {useAppDispatch, useAppSelector} from "./app/hooks";
import {MuzContext} from "./utils/context";
import {PostT, QueryT, UserProfile} from "./utils/types";
import Main from "./components/Main";
import {fetchAllUsers} from "./features/api/accountActions";
import Header from "./components/Header";
import Footer from "./components/Footer";
import {fetchPosts, searchPost} from "./features/api/postActions";

function App() {
    const dispatch = useAppDispatch();
    const [commentFocused, setCommentFocused] = useState(false);
    // const [posts, setPosts] = useState([] as PostT[]);  // Store posts in the state
    const token = useAppSelector(state => state.token);
    const [members, setMembers] = useState<UserProfile[]>([]);
    const [searchResults, setSearchResults] = useState([] as PostT[]);
    const [filterVertical, setFilterVertical] = useState(false);
    const [isGridView, setIsGridView] = useState(true);
    const [isSideBarOpen, setIsSideBarOpen] = useState(true);
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        // fetchPosts().then(setPosts).catch(console.error);
        // fetchPosts().then(setPosts).catch(console.error);
        fetchAllUsers().then(setMembers).catch(console.error);
         // fetchPosts().then(searchResults).catch(console.error);
       // searchPost('title', true, {}).then(setSearchResults).catch(console.error);
    }, []);

    return (
        <div className="container-fluid">
            <MuzContext.Provider value={{commentFocused, setCommentFocused,
                members,setMembers,
                filterVertical,setFilterVertical,
                isGridView,setIsGridView,
                isSideBarOpen,setIsSideBarOpen,
                isEditing, setIsEditing,
                searchResults,setSearchResults
            }}>
                <Header/>
                <Main/>
            </MuzContext.Provider>

            <Footer/>
        </div>
    );
}

export default App;
