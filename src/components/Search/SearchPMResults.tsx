import React, { useContext, useEffect, useState } from 'react';
import PostCard from "../Post/PostCard";
import { MuzContext } from "../../utils/context";
import { useParams } from "react-router-dom";
import { searchPost } from "../../features/api/postActions";

const SearchPMResults = () => {
    const { searchResults, setSearchResults } = useContext(MuzContext);
    const { category } = useParams();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchPosts = async () => {
            setLoading(true);
            setError(null); // Reset error state
            try {
                const results = await searchPost("title", true, { category });
                setSearchResults(results);
            } catch (e) {
                console.error("Error fetching search results:", e);
                setError("Failed to fetch posts. Please try again later.");
            } finally {
                setLoading(false);
            }
        };
        if (category) {
            fetchPosts().catch(console.error);
        }
    }, [category, setSearchResults]);

    return (
        <div>
            {loading ? (
                <div className="text-center mt-4">
                    <div
                        className="spinner-border text-primary"
                        style={{ width: '3rem', height: '3rem' }}
                        role="status"
                    >
                        <span className="sr-only">Loading...</span>
                    </div>
                </div>
            ) : error ? (
                <p className="text-center text-danger fw-bold">{error}</p>
            )
            //     : searchResults.length === 0 ? (
            //     <p className="text-center text-muted">No posts found.</p>
            // )
                    : (
                <div className="row g-3">
                    {searchResults.map((post) => (
                        <PostCard post={post} key={post.id} />
                        // <div></div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default SearchPMResults;
