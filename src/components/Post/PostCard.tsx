import React, {useContext} from "react";
import {FaRegComments} from "react-icons/fa";
import {Link, useNavigate} from "react-router-dom";
import {PostT} from "../../utils/types";
import {MuzContext} from "../../utils/context";
import {defaultPic} from "../../utils/constants";

interface PostCardProps {
    post: PostT;
}

const PostCard: React.FC<PostCardProps> = ({post}) => {
    const {members, setCommentFocused, filterVertical, isGridView} =
        useContext(MuzContext);
    const navigate = useNavigate();

    // Safely format date
    const formatDate = (date?: string) =>
        date
            ? new Date(date).toLocaleDateString("en-US", {
                year: "2-digit",
                month: "2-digit",
                day: "2-digit",
            })
            : "N/A";

    // Render Grid View
    const renderGridView = () => (
        <div className={`${filterVertical ? "col-md-3" : "col-md-4"} col-sm-6`} style={{height: "200px"}}>
            <div className="card hover-effect shadow-lg overflow-hidden h-100">
                {/* Image Section */}
                <div className="position-relative overflow-hidden">
                    <img
                        src={post.gallery?.[0] || defaultPic}
                        alt={post.title || "Post Image"}
                        className="card-img-top"
                    />
                </div>

                {/* Content Section */}
                <div className="card-body d-flex flex-column">
                    <h6 className="card-title text-primary fw-bold">
                        {post.title || "Untitled Post"}
                    </h6>
                    <p className="card-text text-muted text-truncate">
                        {post.description && post.description.length > 100
                            ? `${post.description.substring(0, 100)}...`
                            : post.description || "No description available"}
                    </p>
                    <Link
                        to={`/post/${post.id}`}
                        className="btn btn-outline-primary rounded-pill align-self-start mt-auto"
                        style={{fontSize: "2.5vh"}}
                    >
                        Read More
                    </Link>
                </div>

                {/* Footer Section */}
                <div className="card-footer d-flex justify-content-between align-items-center bg-white">
                    <div className="d-flex align-items-center gap-2">
                        <button
                            className="btn btn-link text-muted p-0"
                            onClick={() => {
                                setCommentFocused(true);
                                navigate(`/post/${post.id}`);
                            }}
                        >
                            <FaRegComments/>
                        </button>
                        <div className="avatar-group d-flex">
                            {post.comments?.slice(0, 3).map((comment, index) => {
                                const user = members?.find((m) => m.login === comment.author);
                                return user ? (
                                    <img
                                        key={index}
                                        alt={user.firstName || user.lastName || user.login}
                                        src={user.avatar || defaultPic}
                                        className="rounded-circle"
                                        style={{width: "24px", height: "24px"}}
                                    />
                                ) : null;
                            })}
                        </div>
                        <small className="text-muted">
                            {post.comments && post.comments?.length > 0
                                ? `+${post.comments.length} comments`
                                : "No comments yet"}
                        </small>
                    </div>
                    <small className="text-muted">{formatDate(post.dateCreated)}</small>
                </div>
            </div>
        </div>
    );

    // Render List View
    const renderListView = () => (
        <div className="col-12">
            <div className="card hover-effect mb-3 shadow-lg border-0">
                <div className="row g-0 align-items-center">
                    {/* Image Section */}
                    <div className="col-md-4">
                        <img
                            src={post.gallery?.[0] || defaultPic}
                            alt={post.title || "Post Image"}
                            className="img-fluid rounded-start"
                        />
                    </div>

                    {/* Content Section */}
                    <div className="col-md-8 d-flex flex-column p-3">
                        <h5 className="text-primary fw-bold">
                            {post.title || "Untitled Post"}
                        </h5>
                        <p className="text-muted mb-2">
                            {post.description && post.description.length > 150
                                ? `${post.description.substring(0, 150)}...`
                                : post.description || "No description available"}
                        </p>
                        <div className="d-flex justify-content-between align-items-center mt-auto">
                            <Link
                                to={`/post/${post.id}`}
                                className="btn btn-primary rounded-pill"
                            >
                                Read More
                            </Link>
                            <div className="d-flex align-items-center gap-2">
                                <button
                                    className="btn btn-link text-muted p-0"
                                    onClick={() => {
                                        setCommentFocused(true);
                                        navigate(`/post/${post.id}`);
                                    }}
                                >
                                    <FaRegComments/>
                                </button>
                                <small className="text-muted">
                                    {post.comments && post.comments?.length > 0
                                        ? `+${post.comments.length} comments`
                                        : "No comments yet"}
                                </small>
                                <small className="text-muted">
                                    {formatDate(post.dateCreated)}
                                </small>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    return isGridView ? renderGridView() : renderListView();
};

export default PostCard;
