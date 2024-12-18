import React, {useContext, useEffect, useState} from 'react';
import HeaderEntry from '../HeaderEntry';
import SearchPSideBar from './SearchPSideBar';
import {MuzContext} from '../../utils/context';
import {searchPost} from '../../features/api/postActions';
import {QueryT} from '../../utils/types';
import {useNavigate} from 'react-router-dom';
import SearchPMain from "./SearchPMain";

const SearchPage = () => {
    const [field, setField] = useState('title');
    const [asc, setAsc] = useState(true);
    const [query, setQuery] = useState({} as QueryT);

    const {filterVertical, isSideBarOpen, setSearchResults} = useContext(MuzContext);
    // const [searchResults, setSearchResults] = useState<PostT[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    const highlightMatches = (text: string, query: string) => {
        if (!query) return text;

        const regex = new RegExp(`(${query})`, 'gi');
        return text.split(regex).map((part, index) =>
            part.toLowerCase() === query.toLowerCase() ? (
                <span key={index} className="highlighted-match">
                    {part}
                </span>
            ) : (
                <span key={index}>{part}</span>
            )
        );
    };

    const fetchResults = () => {
        setLoading(true);
        setError(null);

        try {
            searchPost(field, asc, query).then(setSearchResults).catch(console.error);
        } catch (err) {
            console.error('Search Error:', err);
            setError('Failed to fetch search results. Please try again.');
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        fetchResults()
    }, [query]);

    return (
        <div className="py-3">
            <HeaderEntry/>
            <div className="row">
                <div
                    className={`${filterVertical ? 'col-md-1' : 'col-md-3'} sideBar p-0 d-md-block ${isSideBarOpen ? 'd-block' : 'd-none'}`}
                >
                    <SearchPSideBar/>
                </div>

                {/* Main Content */}
                <div className={`mainBar ${filterVertical ? 'col-md-11' : 'col-md-9'}`}
                ><SearchPMain/></div>
            </div>
        </div>
    );
};

export default SearchPage;
