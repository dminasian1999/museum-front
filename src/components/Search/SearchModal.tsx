import React, {useContext, useEffect, useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {searchPost} from '../../features/api/postActions';
import {MuzContext} from "../../utils/context";

interface SearchModalProps {
    open: boolean;
    onClose: () => void;
}

const SearchModal: React.FC<SearchModalProps> = ({ open, onClose }) => {
    const [searchQuery, setSearchQuery] = useState('');
    // const [searchResults, setSearchResults] = useState<PostT[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const nav = useNavigate();
    const {searchResults, setSearchResults} = useContext(MuzContext);

    const highlightMatches = (text: string, query: string) => {
        if (!query) return text;

        const regex = new RegExp(`(${query})`, 'gi');
        return text.split(regex).map((part, index) =>
            regex.test(part) ? (
                <span key={index} className="bg-warning fw-bold">
                    {part}
                </span>
            ) : (
                <span key={index}>{part}</span>
            )
        );
    };



    useEffect(() => {
        const fetchResults = async () => {


            setLoading(true);
            setError(null);

            try {
                const results = await searchPost('title', true, {title:searchQuery});
                setSearchResults(results);
            } catch (err) {
                console.error('Search Error:', err);
                setError('Failed to fetch search results. Please try again.');
            } finally {
                setLoading(false);
            }
        };
        fetchResults().catch(console.error);
    }, [searchQuery, setSearchResults]);

    return (
        <div
            className={`modal fade ${open ? 'show d-block' : ''}`}
            tabIndex={-1}
            role="dialog"
            aria-labelledby="search-modal-title"
            aria-hidden={!open}
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
            onClick={onClose} // Close modal when clicking on the backdrop
        >
            <div
                className="modal-dialog modal-dialog-centered"
                role="document"
                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside modal content
            >
                <div className="modal-content p-4 rounded-3 shadow-lg">
                    <div className="modal-header">
                        <h5 className="modal-title" id="search-modal-title">
                            Search for Posts
                        </h5>
                        <button
                            type="button"
                            className="btn-close"
                            aria-label="Close"
                            onClick={onClose}
                        ></button>
                    </div>
                    <div className="modal-body">
                        <form className="mb-3">
                            <div className="form-group">
                                <input
                                    type="text"
                                    className="form-control rounded-pill"
                                    placeholder="Enter your query..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                        </form>

                        <div className="border-top border-bottom py-2 my-3">
                            <button
                                className="btn btn-outline-primary w-100 rounded-pill"
                                onClick={() => {
                                    nav(`/search`);
                                    onClose();
                                }}
                            >
                                Advanced Search
                            </button>
                        </div>

                        {loading ? (
                            <div className="d-flex justify-content-center align-items-center my-4">
                                <div
                                    className="spinner-border text-primary"
                                    role="status"
                                    aria-hidden="true"
                                ></div>
                            </div>
                        ) : error ? (
                            <p className="text-danger mt-2">{error}</p>
                        ) : searchResults.length > 0 ? (
                            <div
                                className="list-container mt-3"
                                style={{
                                    maxHeight: '300px', // Adjust this height as needed
                                    overflowY: 'auto',
                                    border: '1px solid #ddd',
                                    borderRadius: '4px',
                                }}
                            >
                                <ul className="list-group">
                                    {searchResults.map((post) => (
                                        <li
                                            key={post.id}
                                            className="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
                                            onClick={() => {
                                                nav(`/post/${post.id}`);
                                                onClose();
                                            }}
                                            style={{
                                                cursor: 'pointer',
                                                transition: 'all 0.3s ease-in-out',
                                            }}
                                        >
                                            <span>{highlightMatches(post.title, searchQuery)}</span>
                                            <i className="bi bi-arrow-right-circle"></i>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ) : (
                            <p className="text-secondary mt-2">
                                No results found for "{searchQuery}".
                            </p>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
};

export default SearchModal;
