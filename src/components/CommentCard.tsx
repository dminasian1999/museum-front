import React, {useContext, useEffect, useState} from 'react';
import {formatDistanceToNow} from 'date-fns';
import EmojiPicker from 'emoji-picker-react';
import {useNavigate} from "react-router-dom";
import {CommentT, PostT, UserProfile} from "../utils/types";
import {useAppDispatch, useAppSelector} from "../app/hooks";
import {MuzContext} from "../utils/context";
import {addComment, deleteComment} from "../features/api/postActions";

const CommentCard = ({post}: { post: PostT }) => {
    const [message, setMessage] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);
    const [comments, setComments] = useState([] as CommentT[]);
    const [visibleComments, setVisibleComments] = useState(3); // Show 3 comments by default
    const [error, setError] = useState<string | null>(null); // Added for error display
    const nav = useNavigate();
    const user = useAppSelector(state => state.user.profile);
    const token = useAppSelector(state => state.token);
    const dispatch = useAppDispatch();
    const {members} = useContext(MuzContext);

    useEffect(() => {
        if (post && post.comments && post.comments.length > 0) {
            setComments(post.comments);
        }
    }, [post]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (token) {
            const newCom: CommentT = {
                postId: post.id,
                author: user.login,
                message,
                dateCreated: new Date().toISOString(),
            };
            await addComment(newCom, token).then((newPost: PostT) => setComments(newPost.comments || []));
            setMessage('');
            setShowEmojiPicker(false);
        } else {
            setShowModal(true);
        }
    };

    const handleDelete = async (comment: CommentT) => {
        try {
            setError(null); // Clear previous errors
            const updatedPost = await deleteComment(comment, post.id, token);
            setComments(updatedPost.comments || []);
        } catch (error: any) {
            console.error("Error deleting comment:", error.message);
            setError("Failed to delete comment. Please try again.");
        }
    };

    const getAuthorName = (author: string, members: UserProfile[]) => {
        const sender = members.find(m => m.login === author);
        return sender && (sender.firstName || sender.lastName)
            ? `${sender.firstName} ${sender.lastName}`
            : author.split('@')[0];
    };

    const handleViewMore = () => {
        setVisibleComments(prev => prev + 3);
    };

    return (
        <div className="card shadow-lg rounded-4 bg-light px-3">
            <div className="card-body">
                {/* Error Display */}
                {error && <div className="alert alert-danger">{error}</div>}

                {/* Comment Form */}
                <form onSubmit={handleSubmit} className="input-group mb-4">
                    <input
                        type="text"
                        className="form-control rounded-start"
                        placeholder="Add a comment..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        required
                    />
                    <button
                        type="button"
                        className="btn btn-light"
                        onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                    >
                        😀
                    </button>
                    <button type="submit" className="btn btn-primary">
                        <i className="fas fa-paper-plane"></i>
                    </button>
                </form>

                {/* Emoji Picker */}
                {showEmojiPicker && (
                    <div className="position-relative">
                        <EmojiPicker
                            className="position-absolute top-0 end-0 z-index-3 bg-light border rounded shadow-sm"
                            onEmojiClick={(emoji) => setMessage((prevMessage) => prevMessage + emoji.emoji)}
                        />
                    </div>
                )}

                {/* Comment List */}
                <ul className="list-unstyled">
                    {comments
                        .sort((a, b) => new Date(b.dateCreated).getTime() - new Date(a.dateCreated).getTime())
                        .slice(0, visibleComments)
                        .map((comment, index) => (
                            <li key={index} className="mb-3">
                                <div className="d-flex justify-content-between align-items-center mb-1">
                                    <small className="text-muted">
                                        By: <span
                                        className="text-primary">{getAuthorName(comment.author, members)}</span>
                                    </small>
                                    {user.roles?.includes("MODERATOR") && (
                                        <button
                                            className="btn btn-link text-danger p-0"
                                            onClick={() => handleDelete(comment)}
                                        >
                                            <i className="fas fa-trash-alt"></i>
                                        </button>
                                    )}
                                </div>
                                <p className="mb-1">{comment.message}</p>
                                <small className="text-muted">
                                    {formatDistanceToNow(new Date(comment.dateCreated), {addSuffix: true})}
                                </small>
                                <hr/>
                            </li>
                        ))}
                </ul>

                {/* View More Button */}
                {comments.length > visibleComments && (
                    <button className="btn btn-link text-primary p-0" onClick={handleViewMore}>
                        View More
                    </button>
                )}
            </div>
        </div>
    );
};

export default CommentCard;
