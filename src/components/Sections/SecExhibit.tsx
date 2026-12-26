import {useEffect, useRef, useState} from "react";
import {Link} from "react-router-dom";
import {ArrowRight} from "lucide-react";
import {searchPost} from "../../features/api/postActions";
import type {PostT} from "../../utils/types";
import PostCard from "../Post/PostCard";
import "../catalog.css";

export default function SecExhibit() {
    const section = useRef<HTMLElement>(null);
    const [posts, setPosts] = useState<PostT[]>();
    const [error, setError] = useState("");
    const [retry, setRetry] = useState(0);

    useEffect(() => {
        const controller = new AbortController();
        const load = async () => {
            try {
                const results = await searchPost("dateCreated", false, {}, controller.signal, 3);
                if (!controller.signal.aborted) setPosts(results.slice(0, 3));
            } catch {
                if (!controller.signal.aborted) setError("The latest posts are unavailable right now.");
            }
        };
        let observer: IntersectionObserver | undefined;
        if ("IntersectionObserver" in window && section.current) {
            observer = new IntersectionObserver(([entry]) => {
                if (entry.isIntersecting) {
                    observer?.disconnect();
                    void load();
                }
            }, {rootMargin: "200px"});
            observer.observe(section.current);
        } else void load();
        return () => {
            observer?.disconnect();
            controller.abort();
        };
    }, [retry]);

    return <section ref={section} className="wrap section">
        <div className="section-title">
            <h2>Latest from the museum</h2>
            <Link className="text-link" to="/blog?sort=-dateCreated">All posts <ArrowRight/></Link>
        </div>
        {error ? <div role="alert">{error} <button className="text-link" onClick={() => {
            setError("");
            setRetry(count => count + 1);
        }}>Try again</button></div> : !posts ? <p role="status">Loading posts…</p>
            : posts.length ? <div className="home-posts">
                {posts.map(post => <PostCard key={post.id} post={post}/>)}
            </div> : <p>There are no posts yet. <Link to="/about">Read about the museum</Link></p>}
    </section>;
}
