import React, {useContext, useEffect, useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {useAppSelector, useSearch} from '../../app/hooks';
import {PostT} from '../../utils/types';
import {deletePost, fetchPosts, searchPost} from '../../features/api/postActions';
import {MuzContext} from "../../utils/context";

const PostTable = () => {
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [postIdToDelete, setPostIdToDelete] = useState('');
    const navigate = useNavigate();
    const token = useAppSelector(state => state.token);
    const [, setPosts] = useState([] as PostT[]);
    const [error, setError] = useState<string | null>(null);
    const [field] = useState('title');
    const [asc] = useState(true);
    const [query] = useState('');
    const { setIsEditing,searchResults} = useContext(MuzContext);
    const [loading, setLoading] = useState(true);

    // const { results, loading, error } = useSearch(field, asc, {title:""});

    const getPosts = async () => {
        await fetchPosts().then(setPosts).catch(console.error);
    };

    useEffect(() => {

        searchPost(field,asc, {title:query}).then(setPosts).catch(console.error);
        setLoading(false)
        // getPosts().catch(console.error);
    }, [asc, field, query]);

    const handleDelete = async () => {
        try {
            const deletedPost = await deletePost(postIdToDelete!, token);
            setPosts(posts => posts.filter((p: PostT) => p.id !== deletedPost.id));
            setShowDeleteModal(false);
        } catch (error) {
            setError('Failed to delete the post');
        } finally {
            setShowDeleteModal(false);
        }
    };

    return (
        <div className="post-list-container mt-5">
            <div className="btn btn-primary add-post-button mb-4 w-100" onClick={() => {
                setIsEditing(true);
                navigate(`/post/details`);
            }}>
                Add Post
            </div>
            <h3 className="post-list-title text-center text-primary">All Posts</h3>
            {/*<h3 className="text-center text-primary">All Posts</h3>*/}



            {error && <p className="error-message text-danger text-end">{error}</p>}

            {loading ? (
                <div className="loading-spinner text-center mt-4">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            ) : error ? (
                <p className="error-text text-center text-danger fw-bold">{error}</p>
            ) : searchResults.length === 0 ? (
                <p className="no-posts-text text-center text-muted">No posts found.</p>
            ) : (
                <table className="post-table table table-striped table-bordered table-hover">
                    <thead className="post-table-header">
                    <tr>
                        <th className="post-table-title">Title</th>
                        <th className="post-table-type">Type</th>
                        <th className="post-table-date">Date Created</th>
                        <th className="post-table-actions">Actions</th>
                    </tr>
                    </thead>
                    <tbody className="post-table-body">
                    {searchResults?.map(post => (
                        <tr key={post.id} className="post-row">
                            <td className="post-title">{post.title}</td>
                            <td className="post-type">{post.category}</td>
                            <td className="post-date">{
                                post.dateCreated
                                    ? new Date(post.dateCreated).toLocaleString('en-US', {
                                        year: 'numeric',
                                        month: 'numeric',
                                        day: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit',
                                        hour12: false,
                                    })
                                    : 'No date available'
                            }</td>
                            <td className="post-actions">
                                <div
                                    className="btn btn-outline-primary edit-post-button me-2"
                                    onClick={() => {

                                        navigate(`/post/${post.id}`)
                                    }}
                                >
                                    Edit
                                </div>
                                <div
                                    className="btn btn-outline-danger delete-post-button"
                                    onClick={() => {
                                        setPostIdToDelete(post.id);
                                        setShowDeleteModal(true);
                                    }}
                                >
                                    Delete
                                </div>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            )}

            {showDeleteModal && (
                <div className="modal delete-modal" tabIndex={-1} role="dialog">
                    <div className="modal-dialog" role="document">
                        <div className="modal-content">
                            <div className="modal-header delete-modal-header">
                                <h5 className="modal-title delete-modal-title">Delete Post</h5>
                                <button type="button" className="close" onClick={() => setShowDeleteModal(false)}>
                                    <span>&times;</span>
                                </button>
                            </div>
                            <div className="modal-body delete-modal-body">
                                Are you sure you want to delete this post?
                            </div>
                            <div className="modal-footer delete-modal-footer">
                                <div className="btn btn-secondary cancel-button" onClick={() => setShowDeleteModal(false)}>
                                    Cancel
                                </div>
                                <div className="btn btn-danger confirm-delete-button" onClick={()=>handleDelete}>
                                    Delete
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PostTable;
