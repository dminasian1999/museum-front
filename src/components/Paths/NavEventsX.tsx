// import React from 'react';
// import CategoryCard from "../../other/CategoryCard";
// import { categories } from "../../../utils/constants";
//
// const NavCollections = () => {
//     return (
//         <section className="container mx-auto py-10 px-4">
//             <h2 className="text-center mb-8 text-2xl md:text-3xl text-red-600 font-bold">Our Collections</h2>
//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//                 {categories.map((cat, index) => (
//                     <CategoryCard category={cat} key={index} isGridView={true} />
//                 ))}
//             </div>
//         </section>
//     );
// };
//
// export default NavCollections;
import React, {useContext, useEffect, useState} from 'react';
import CategoryCard from "../CategoryCard";
import { categories } from "../../utils/constants";
import {MuzContext} from "../../utils/context";
import {useParams} from "react-router-dom";
import {searchPost} from "../../features/api/postActions";
import PostCard from "../Post/PostCard";

const NavEventsX = () => {
    const { searchResults, setSearchResults } = useContext(MuzContext);
    const category = 'Events And Exhibitions'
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
        // <section className="container py-5">
        //     <h2 className="text-center mb-4 text-danger">Our Collections</h2>
        //     <div className="row g-4">
        //         {categories.map((cat, index) => (
        //             <div className="col-md-4 col-6" key={index}>
        //                 <CategoryCard category={cat} />
        //             </div>
        //         ))}
        //     </div>
        // </section>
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

export default NavEventsX;
