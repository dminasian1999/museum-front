import React, { useContext, useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import ErrorPage from "../ErrorPage";
import CommentCard from "../CommentCard";
import { MuzContext } from "../../utils/context";
import { PostT } from "../../utils/types";
import { getPostById } from "../../features/api/postActions";
import PostHeader from "./PostHeader";
import PostBody from "./PostBody";

const PostPage = () => {
    const { id } = useParams<{ id: string }>();
    const { commentFocused, setCommentFocused, isEditing, setIsEditing } = useContext(MuzContext);
    const [post, setPost] = useState<PostT | null>(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const commentTextFieldRef = useRef<HTMLDivElement>(null);
    const inventorySectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                setLoading(true);
                setErrorMessage(null); // Clear previous errors
                const data = await getPostById(id!);
                setPost(data);
                if (commentFocused) {
                    requestAnimationFrame(() => {
                        commentTextFieldRef.current?.scrollIntoView({ block: "center" });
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

    useEffect(() => {
        if (isEditing && inventorySectionRef.current) {
            inventorySectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    }, [isEditing]);

    if (loading) {
        return (
            <div className="modal d-flex bg-black bg-opacity-50">
                <div className="modal-dialog modal-dialog-centered">
                    <div
                        className="spinner-border text-warning"
                        style={{ width: "4rem", height: "4rem" }}
                        role="status"
                    />
                </div>
            </div>
        );
    }

    if (errorMessage) {
        return <ErrorPage message={errorMessage} />;
    }

    if (!post) {
        return <ErrorPage message="Post does not exist." />;
    }

    return (
        <section className="bg-dark text-break">
            <PostHeader post={post} setPost={setPost} />
            <div className="card shadow bg-body-tertiary bg-opacity-75 mx-5" style={{ marginTop: "-270px" }}>
                <div>
                    <PostBody post={post} />
                </div>
                <div className="w-75 m-auto" ref={commentTextFieldRef}>
                    <CommentCard post={post} />
                </div>
            </div>
        </section>
    );
};

export default PostPage;
