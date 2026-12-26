import {useEffect} from "react";
import {Link, useLocation, useParams} from "react-router-dom";
import type {PostT} from "../../utils/types";
import CommentCard from "../CommentCard";
import PostHeader from "./PostHeader";
import PostBody from "./PostBody";
import PostLoader from "./PostLoader";
import "../catalog.css";

function Detail({post}: {post: PostT}) {
    const {hash, state} = useLocation();
    useEffect(() => {
        document.title = `${post.title || "Untitled"} | Mardigian Armenian Museum`;
    }, [post.title]);
    useEffect(() => {
        if (hash === "#comments") document.getElementById("comments")?.focus();
    }, [hash]);

    return (
        <article>
            {state?.notice && <p role="status">{state.notice}</p>}
            <PostHeader post={post}/>
            <PostBody post={post}/>
            <CommentCard post={post}/>
        </article>
    );
}

export default function PostPage() {
    const {id = ""} = useParams();
    const {state} = useLocation();
    const from = state?.results;
    const results = typeof from === "string" && /^\/(blog|collections|events)([/?]|$)/.test(from) ? from : null;
    return (
        <section className="catalog">
            <Link className="catalog-back" to={results || "/blog"}>
                ← {results ? "Back to results" : "Browse all items"}
            </Link>
            <PostLoader key={id} id={id}>{post => <Detail post={post}/>}</PostLoader>
        </section>
    );
}
