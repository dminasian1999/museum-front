import React, {useContext, useEffect, useState} from 'react';
import HeaderEntry from '../HeaderEntry';
import SearchPSideBar from './SearchPSideBar';
import {MuzContext} from '../../utils/context';
import {searchPost} from '../../features/api/postActions';
import {QueryT} from '../../utils/types';
import SearchPMain from "./SearchPMain";

const SearchPage = () => {
    const [field] = useState('title');
    const [asc] = useState(true);
    const [query] = useState({} as QueryT);

    const {filterVertical, isSideBarOpen, setSearchResults} = useContext(MuzContext);
    // const [searchResults, setSearchResults] = useState<PostT[]>([]);
    const [, setLoading] = useState(false);
    const [ setError] = useState<string | null>(null);





    useEffect(() => {
        const fetchResults = () => {
            setLoading(true);
            // @ts-ignore
            setError(null);

            try {
                searchPost(field, asc, query).then(setSearchResults).catch(console.error);
            } catch (err) {
                console.error('Search Error:', err);
                // @ts-ignore
                setError('Failed to fetch search results. Please try again.');
            } finally {
                setLoading(false);
            }
        };
        fetchResults()
    }, [asc, field, query, setError, setSearchResults]);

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
