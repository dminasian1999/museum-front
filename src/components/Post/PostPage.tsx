import React, {useContext, useEffect, useRef, useState} from "react";
import {useParams} from "react-router-dom";
import ErrorPage from "../ErrorPage";
import CommentCard from "../CommentCard";
import {MuzContext} from "../../utils/context";
import {PostT} from "../../utils/types";
import {getPostById} from "../../features/api/postActions";
import PostHeader from "./PostHeader";
import PostBody from "./PostBody";

const PostPage = () => {
    const {id} = useParams<{ id: string }>();
    const {commentFocused, setCommentFocused, isEditing} = useContext(MuzContext);
    const [post, setPost] = useState<PostT | null>(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const commentTextFieldRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                setLoading(true);
                setErrorMessage(null);
                const data = await getPostById(id!);
                setPost(data);
                if (commentFocused) {
                    requestAnimationFrame(() => {
                        commentTextFieldRef.current?.scrollIntoView({block: "center", behavior: "smooth"});
                        setCommentFocused(false);
                    });
                }
            } catch (error) {
                setErrorMessage("Error fetching post data.");
                setPost(null);
            } finally {
                setLoading(false);
            }
        };

        fetchPost();

        return () => setCommentFocused(false);
    }, [id, isEditing, setCommentFocused]);

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center vh-100 bg-dark">
                <div className="spinner-border text-warning" style={{width: "4rem", height: "4rem"}} role="status"/>
            </div>
        );
    }

    if (errorMessage) {
        return <ErrorPage message={errorMessage}/>;
    }

    if (!post) {
        return <ErrorPage message="Post does not exist."/>;
    }

    return (
        <section className="post-page bg-dark">
            <PostHeader post={post} setPost={setPost}/>
            <div className="post-content container">
                <div className="card shadow rounded bg-white" style={{marginTop: '-320px'}}>
                    <div className="card-bod">
                        <PostBody post={post}/>
                    </div>
                    <div className="comment-section container z-3" ref={commentTextFieldRef}>
                        <CommentCard post={post}/>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PostPage;
