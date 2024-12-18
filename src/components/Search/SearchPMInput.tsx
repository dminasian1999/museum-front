import React, {useContext, useState} from 'react';
import {MuzContext} from "../../utils/context";
import {searchPost} from "../../features/api/postActions";

interface SearchBarProps {
    query: string
    setQuery: (value: string) => void;
}

const SearchPMInput = () => {
    const [searchValue, setSearchValue] = useState('');
    const {setSearchResults} = useContext(MuzContext);

    const handleSearchClick = () => {
        searchPost("title", true, {title: searchValue})
            .then(setSearchResults);

    };


    return (
        <div className="col-md-11 col-sm-11 search d-flex">
            <input
                className="form-control w-100"
                type="text"
                placeholder="Search for posts..."
                value={searchValue}
                onKeyDown={(k) => k.key === 'Enter' && handleSearchClick()} // Fixed the handler
                onChange={(e) => setSearchValue(e.target.value)}
                aria-label="Search for posts"
            />
            <button
                className="btn btn-primary ms-2"
                onClick={handleSearchClick}
            >
                Search
            </button>
        </div>
    );
};

export default SearchPMInput;
