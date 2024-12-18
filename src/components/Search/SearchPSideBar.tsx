import React, {useContext} from 'react';
// import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
// import {faFilter} from '@fortawesome/free-solid-svg-icons';
import SearchPSBFull from "./SearchPSBFull";
import {MuzContext} from "../../utils/context";

interface NavBlogSideBarProps {
    onFilter: (filters: any) => void;
    setIsFilterVisible: () => void;
}

const SearchPSideBar = () => {
    const {filterVertical,setFilterVertical} = useContext(MuzContext);

    return (

    filterVertical ? (
        <div
            className="py-2 my-2  w-100 rounded-end-4 bg-primary text-white d-flex  align-items-center justify-content-center"
            style={{cursor: 'pointer'}}
            onClick={() => setFilterVertical(false)}>
            <span>{`${filterVertical ? '' : 'Hide'} Filters `}</span>
            <i className={`iconFilter fa fa-filter ms-1`}></i>

        </div>

    ) : (
        <SearchPSBFull />

    )
    );
};

export default SearchPSideBar;
