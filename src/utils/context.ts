import {createContext, useState} from "react";
import {PostT, UserProfile} from "./types";


export const MuzContext = createContext({
    commentFocused: false,
    setCommentFocused: (focused: boolean) => {},
    members: [] as UserProfile[], // Default empty array
    setMembers: (mms: UserProfile[]) => {},
    filterVertical: false,
    setFilterVertical: (e: boolean) => {},
    isGridView: false,
    setIsGridView: (e: boolean) => {},
    isSideBarOpen: false,
    setIsSideBarOpen: (e: boolean) => {},

    isMobileNavOpen: false,
    setIsMobileNavOpen: (e: boolean) => {},

    isEditing: false,
    setIsEditing: (e: boolean) => {},

    darkMode: false,
    setDarkMode: (e: boolean) => {},
    isUserManu: false,
    setIsUserManu: (e: boolean) => {},
    searchResults: [] as PostT[], // Default empty array
    setSearchResults: (res: PostT[]) => {},

});

