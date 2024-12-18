import React, {useContext, useState} from 'react';
import {sortingFields} from "../../utils/constants";
import {MuzContext} from "../../utils/context";
import {QueryT} from "../../utils/types";
import {searchPost} from "../../features/api/postActions";

const Sorting = () => {
    const {searchResults,setSearchResults} = useContext(MuzContext);
    const [field, setField] = useState('title');
    const [asc, setAsc] = useState(true);
    const [ setLoading] = useState(false);
    const [ setError] = useState<string | null>(null);
    const [query] = useState({} as QueryT);

    const handleSort = async (sortField:any) => {
        setField(sortField);
        setAsc(!asc);
        // @ts-ignore
        setLoading(true);

        await searchPost(field, asc, query).then(setSearchResults).catch(console.error);
        // @ts-ignore
        setLoading(false);

        // @ts-ignore
        setError(null);
    };
    return (
        <div className="row">
            <div className="sortings d-flex justify-content-start align-items-center mt-4">
                {sortingFields.map(({fieldN, name}) => (
                    <button key={fieldN}
                            className={`btn btn-sm text-capitalize btn-outline-primary me-2 sorting-button ${
                                field === fieldN ? 'active-sorting' : ''
                            }`}
                            onClick={() => {
                                // if (name === 'rating'){
                                //
                                // }
                                handleSort(fieldN).catch(console.error)
                            }}
                            title={`Sort by ${name}`}
                    >
                        {name}
                        {field === fieldN && (
                            <svg
                                width="12"
                                height="12"
                                xmlns="http://www.w3.org/2000/svg"
                                className="ms-1"
                            >
                                <path
                                    d={asc ? "M6 2l4 8H2l4-8z" : "M6 10l4-8H2l4 8z"}
                                    fill="currentColor"
                                />
                            </svg>
                        )}
                    </button>
                ))}
                <div className="text-primary-emphasis small">{`Results: ${searchResults.length}`}</div>
            </div>
        </div>
    );
};

export default Sorting;
