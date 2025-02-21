import React, {useContext, useEffect, useState} from 'react';
import {MuzContext} from "../../utils/context";
import {useParams} from "react-router-dom";
import {searchPost} from "../../features/api/postActions";
import PostCard1 from "../Post/PostCard1";
import HeaderEntry from "../HeaderEntry";
import ViewToggle from "../Navigation/ViewToggle";
import SearchPMInput from "../Search/SearchPMInput";
import Sorting from "../Search/Sorting";

const NavEvents = () => {

    const {searchResults, setSearchResults} = useContext(MuzContext);
    const {category} = useParams();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const postsPerPage = 12;

    const fetchPosts = async () => {
        setLoading(true);
        setError(null);
        try {
            const results = await searchPost("dateFrom", true, {category});
            setSearchResults(results);
        } catch (e) {
            console.error("Error fetching search results:", e);
            setError("Failed to fetch posts. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (category) {
            fetchPosts();
        }
    }, [category]);

    // Calculate pagination values
    const totalPosts = searchResults.length;
    const totalPages = Math.ceil(totalPosts / postsPerPage);
    const indexOfLastPost = currentPage * postsPerPage;
    const indexOfFirstPost = indexOfLastPost - postsPerPage;
    const currentPosts = searchResults.slice(indexOfFirstPost, indexOfLastPost);

    const handlePageChange = (page: any) => {
        if (page >= 1 && page <= totalPages && page !== currentPage) {
            setCurrentPage(page);
            // Scroll to top smoothly
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    };

    return (
        <div>
            <HeaderEntry/>
            <div className={"p-5 "}>
                <div className="ro pt-2 details d-flex align-items-center justify-content-between">
                    <ViewToggle/>
                    {!category && <SearchPMInput/>}
                </div>
                <Sorting/>
                {loading ? (
                    <div className="text-center mt-4">
                        <div
                            className="spinner-border text-primary"
                            style={{width: '3rem', height: '3rem'}}
                            role="status"
                        >
                            <span className="sr-only">Loading...</span>
                        </div>
                    </div>
                ) : error ? (
                    <p className="text-center text-danger fw-bold">{error}</p>
                ) : searchResults.length === 0 ? (
                    <p className="text-center text-muted">No posts found.</p>
                ) : (
                    <>
                        <div className="row g-3">
                            {currentPosts.map((post) => (
                                <PostCard1 post={post} key={post.id}/>
                            ))}
                        </div>

                        {/* Pagination with arrows */}
                        {totalPages > 1 && (
                            <nav aria-label="Search results pagination">
                                <ul className="pagination">
                                    <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                                        <button
                                            className="page-link"
                                            onClick={() => handlePageChange(currentPage - 1)}
                                            disabled={currentPage === 1}
                                            aria-label="Previous"
                                        >
                                            <span aria-hidden="true">&larr;</span>
                                        </button>
                                    </li>

                                    {/* Smart page number display */}
                                    {(() => {
                                        const pages = [];
                                        const maxPagesToShow = 5;
                                        const half = Math.floor(maxPagesToShow / 2);
                                        let start = Math.max(1, currentPage - half);
                                        let end = Math.min(totalPages, start + maxPagesToShow - 1);

                                        if (end - start + 1 < maxPagesToShow) {
                                            start = Math.max(1, end - maxPagesToShow + 1);
                                        }

                                        if (start > 1) {
                                            pages.push(1);
                                            if (start > 2) pages.push('...');
                                        }

                                        for (let i = start; i <= end; i++) {
                                            pages.push(i);
                                        }

                                        if (end < totalPages) {
                                            if (end < totalPages - 1) pages.push('...');
                                            pages.push(totalPages);
                                        }

                                        return pages.map((page, index) =>
                                            page === '...' ? (
                                                <li key={`ellipsis-${index}`} className="page-item disabled">
                                                    <span className="page-link">...</span>
                                                </li>
                                            ) : (
                                                <li
                                                    key={page}
                                                    className={`page-item ${currentPage === page ? 'active' : ''}`}
                                                >
                                                    <button
                                                        className="page-link"
                                                        onClick={() => handlePageChange(page)}
                                                    >
                                                        {page}
                                                    </button>
                                                </li>
                                            )
                                        );
                                    })()}

                                    <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                                        <button
                                            className="page-link"
                                            onClick={() => handlePageChange(currentPage + 1)}
                                            disabled={currentPage === totalPages}
                                            aria-label="Next"
                                        >
                                            <span aria-hidden="true">&rarr;</span>
                                        </button>
                                    </li>
                                </ul>
                            </nav>
                        )}
                    </>


                )}
            </div>
        </div>
    );
};


export default NavEvents;
