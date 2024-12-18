import {TypedUseSelectorHook, useDispatch, useSelector} from 'react-redux';
import type {AppDispatch, RootState} from './store';
import {useCallback, useEffect, useState} from 'react';
import {PostT, QueryT} from '../utils/types';
import {debounce} from "lodash";
import {searchPost} from "../features/api/postActions";

// Use throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export const useSearch = (field: string, asc: boolean, query: QueryT) => {
    const [results, setResults] = useState<PostT[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // eslint-disable-next-line react-hooks/exhaustive-deps
    const debouncedSearch = useCallback(
        debounce((searchTerm: string) => {
            if (searchTerm.trim() === '') {
                setResults([]);
                setLoading(false);
                return;
            }
            setLoading(true);
            searchPost(field, asc, query)
                .then(fetchedResults => {
                    setResults(fetchedResults);
                    setError(null);
                })
                .catch(() => {
                    setError('Failed to fetch search results.');
                    setResults([]);
                })
                .finally(() => {
                    setLoading(false);
                });
        }, 500),
        [field,asc]
    );

    useEffect(() => {
        debouncedSearch(query.title!);
        // Cleanup on unmount
        return () => {
            debouncedSearch.cancel();
        };
    }, [query.title, debouncedSearch]);

    return { results, loading, error };
};

// export const useFilters = (filters: any) => {
//     const [filteredPosts, setFilteredPosts] = useState<PostT[]>([]);
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState<string | null>(null);
//
//     useEffect(() => {
//         const applyFilters = () => {
//             setLoading(true);
//             fetchPosts(filters)
//                 .then(response => {
//                     setFilteredPosts(response);
//                     setError(null);
//                 })
//                 .catch(() => {
//                     setError('Failed to apply filters.');
//                     setFilteredPosts([]);
//                 })
//                 .finally(() => {
//                     setLoading(false);
//                 });
//         };
//
//         applyFilters();
//     }, [filters]);
//
//     return { filteredPosts, loading, error };
// };
