import {useContext} from "react";
import {Link, useNavigate} from "react-router-dom";
import {MuzContext} from "../../utils/context";
import {PostT} from "../../utils/types";
import {defaultPic} from "../../utils/constants";

interface PostCardProps {
    post: PostT;
}

const PostCard = ({post}: PostCardProps) => {
    const {setCommentFocused, filterVertical, isGridView} = useContext(MuzContext);
    const navigate = useNavigate();

    const formatDate = (date?: string) =>
        date ? new Date(date).toLocaleDateString("en-US", {
                year: "2-digit",
                month: "2-digit",
                day: "2-digit",
            })
            : "N/A";

    const GridCard = () => (
        <div
            className={`${filterVertical ? "col-lg-3" : "col-lg-4"} col-md-4 col-sm-6  blog-item cle   shadow-sm text-break clearfix`}>
            <div className="blog-item-img ">
                <img className={'w-100 object-fit-cover'}
                     height={200}
                     src={post.gallery?.[0] || defaultPic}
                     alt={post.title || "Post Image"}
                />
            </div>
            <div className="blog-item-info">
                {/*<div className="blog-item-meta">*/}
                {/*    <ul>*/}
                {/*        <li>*/}
                {/*            <a href="#">*/}
                {/*                <i className="far fa-user-circle"></i> By{" "}*/}
                {/*                {post.creator || "Unknown"}*/}
                {/*            </a>*/}
                {/*        </li>*/}
                {/*        <li>*/}
                {/*            <a href="#">*/}
                {/*                <i className="far fa-calendar-alt"></i> {formatDate(post.dateCreated)}*/}
                {/*            </a>*/}
                {/*        </li>*/}
                {/*    </ul>*/}
                {/*</div>*/}
                <h4 className="blog-title">
                    <Link to={`/post/${post.id}`}>{post.title || "Untitled Post"}</Link>
                </h4>
                {/*<p>*/}
                {/*    {post.description && post.description.length > 150*/}
                {/*        ? `${post.description.substring(0, 150)}...`*/}
                {/*        : post.description || "No description available"}*/}
                {/*</p>*/}
                <Link
                    to={`/post/${post.id}`}
                    className="blog-btn"
                    onClick={() => setCommentFocused(true)}
                >
                    Read More <i className="far fa-arrow-right"></i>
                </Link>
                <hr/>
                <div className="d-flex align-items-center gap-2">
                    <button
                        className="btn btn-link text-muted p-0"
                        onClick={() => {
                            setCommentFocused(true);
                            navigate(`/post/${post.id}`);
                        }}
                    >
                        <i className="far fa-comment-dots"></i>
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
    );

    // Render Grid View
    const GridCard1 = () => (
        <div className={`${filterVertical ? "col-md-4" : "col-md-6"} col-lg col-sm-6 blog-item`}>
            <div className="blog-item-img">
                <img
                    height={200}
                    src={post.gallery?.[0] || defaultPic}
                    alt={post.title || "Post Image"}
                    className="img-fluid rounded"
                />
            </div>
            <div className="blog-item-info p-3">
                <div className="blog-item-meta mb-2">
                    <ul className="list-unstyled d-flex gap-3 text-muted">
                        <li>
                            <a href="#" className="text-decoration-none">
                                <i className="far fa-user-circle me-1"></i>
                                {post.creator || "Unknown"}
                            </a>
                        </li>
                        <li>
                            <a href="#" className="text-decoration-none">
                                <i className="far fa-calendar-alt me-1"></i>
                                {formatDate(post.dateCreated)}
                            </a>
                        </li>
                    </ul>
                </div>
                <h4 className="blog-title text-dark fw-bold text-capitalize">
                    <Link to={`/post/${post.id}`} className="text-decoration-none">
                        {post.title || "Untitled Post"}
                    </Link>
                </h4>
                <p className="text-muted">
                    {post.description && post.description.length > 150
                        ? `${post.description.substring(0, 150)}...`
                        : post.description || "No description available"}
                </p>
                <Link
                    to={`/post/${post.id}`}
                    className="btn btn-primary btn-sm mt-2"
                    onClick={() => setCommentFocused(true)}
                >
                    Read More <i className="fas fa-arrow-right ms-1"></i>
                </Link>
            </div>
        </div>
    );

    // Render List View
    const ListCard = () => (
        <div className="col-12 text-break">
            <div className="card hover-effect mb-3 shadow-lg border-0">
                <div className="blog-item row g-0 align-items-center">
                    {/* Image Section */}
                    <div className="blog-item-img col-md-4 ">
                        <img
                            src={post.gallery?.[0] || defaultPic}
                            alt={post.title || "Post Image"}
                            className="img-fluid rounded-start"
                        />
                    </div>

                    {/* Content Section */}
                    <div className="col-md-8 d-flex flex-column p-3 blog-item-info">
                        <h4 className="blog-title text-capitalize">
                            <Link to={`/post/${post.id}`}>{post.title || "Untitled Post"}</Link>
                        </h4>
                        <p className="text-muted mb-2">
                            {post.description && post.description.length > 150
                                ? `${post.description.substring(0, 150)}...`
                                : post.description || "No description available"}
                        </p>
                        <div className="d-flex justify-content-between align-items-center mt-auto">
                            <Link
                                to={`/post/${post.id}`}
                                className="blog-btn"
                                onClick={() => setCommentFocused(true)}
                            >
                                Read More <i className="far fa-arrow-right"></i>
                            </Link>
                            <div className="d-flex align-items-center gap-2">
                                <button
                                    className="btn btn-link text-muted p-0"
                                    onClick={() => {
                                        setCommentFocused(true);
                                        navigate(`/post/${post.id}`);
                                    }}
                                >
                                    <i className="far fa-comment-dots"></i>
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

    )

    return isGridView ? GridCard() : ListCard();
};

export default PostCard;
