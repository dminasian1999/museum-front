import React, {useContext, useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import {useAppSelector} from "../../app/hooks";
import {deletePost, fetchPosts} from "../../features/api/postActions";
import {MuzContext} from "../../utils/context";
import {PostT} from "../../utils/types";

const PostTable = () => {
    const [posts, setPosts] = useState<PostT[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
    const [postToDelete, setPostToDelete] = useState<PostT | null>(null);
    const navigate = useNavigate();
    const token = useAppSelector((state) => state.token);
    const {isEditing, setIsEditing} = useContext(MuzContext);

    // Fetch posts from the API
    const loadPosts = async () => {
        try {
            setError(null);
            setLoading(true);
            const data = await fetchPosts();
            setPosts(data);
        } catch (err) {
            setError("Failed to load posts. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    // Handle delete post
    const handleDelete = async () => {
        if (postToDelete && token) {
            try {
                await deletePost(postToDelete.id, token);
                setPosts((prev) => prev.filter((post) => post.id !== postToDelete.id));
                setShowDeleteModal(false);
            } catch (err) {
                setError("Failed to delete the post.");
            }
        }
    };

    // Navigate to the add or edit post page
    const handleEdit = (postId: string) => {
        setIsEditing(true);
        navigate(`/post/edit/${postId}`);
    };

    const handleAddPost = () => {
        setIsEditing(true);

        navigate(`/post/edit`);
    };

    useEffect(() => {
        loadPosts();
    }, []);

    // Render
    return (
        <div className="mt-5 ">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h3 className="text-primary">Posts</h3>
                <button
                    className="btn btn-primary"
                    onClick={handleAddPost}
                >
                    Add Post
                </button>
            </div>

            {
                loading ? (
                    <div className="text-center">
                        <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                    </div>
                ) : error ? (
                    <p className="text-danger">{error}</p>
                ) : posts.length === 0 ? (
                    <p className="text-muted text-center">No posts available.</p>
                ) : (
                    <div className="table-responsive ">
                        <table className="table table-hover table-bordered">
                            <thead className="table-light">
                            <tr>
                                <th>Title</th>
                                <th>Category</th>
                                <th>Date Created</th>
                                <th>Actions</th>
                            </tr>
                            </thead>
                            <tbody>
                            {posts.map((post) => (
                                <tr key={post.id}>

                                    <td
                                        onClick={() => navigate(`/post/${post.id}`)}
                                        style={{cursor: "pointer"}}
                                    >
                                        {post.title}
                                    </td>
                                    <td
                                        onClick={() => navigate(`/post/${post.id}`)}
                                        style={{cursor: "pointer"}}
                                    >
                                        {post.category || "N/A"}
                                    </td>
                                    <td
                                        onClick={() => navigate(`/post/${post.id}`)}
                                        style={{cursor: "pointer"}}
                                    >
                                        {post.dateCreated
                                            ? new Date(post.dateCreated).toLocaleString("en-US", {
                                                year: "numeric",
                                                month: "numeric",
                                                day: "numeric",
                                                hour: "2-digit",
                                                minute: "2-digit",
                                                hour12: false,
                                            })
                                            : "N/A"}
                                    </td>

                                    <td className="d-flex justify-content-center">
                                        <button
                                            className="btn btn-outline-primary me-2"
                                            onClick={() => handleEdit(post.id)}
                                        >
                                            Edit
                                        </button>
                                        <button
                                            className="btn btn-outline-danger"
                                            onClick={() => {
                                                setPostToDelete(post);
                                                setShowDeleteModal(true);
                                            }}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                )
            }

            {
                showDeleteModal && postToDelete && (
                    <div className="modal show d-block" tabIndex={-1} role="dialog">
                        <div className="modal-dialog" role="document">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title">Confirm Delete</h5>
                                    <button
                                        type="button"
                                        className="btn-close"
                                        aria-label="Close"
                                        onClick={() => setShowDeleteModal(false)}
                                    ></button>
                                </div>
                                <div className="modal-body">
                                    <p>
                                        Are you sure you want to delete{" "}
                                        <strong>{postToDelete.title}</strong>?
                                    </p>
                                </div>
                                <div className="modal-footer">
                                    <button
                                        className="btn btn-secondary"
                                        onClick={() => setShowDeleteModal(false)}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        className="btn btn-danger"
                                        onClick={handleDelete}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            }
        </div>
    )
        ;
};

export default PostTable;
