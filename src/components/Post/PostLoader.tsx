import {useEffect, useState} from "react";
import type {ReactNode} from "react";
import {Link} from "react-router-dom";
import {getPostById} from "../../features/api/postActions";
import type {PostT} from "../../utils/types";

interface Props {
    id: string;
    children: (item: PostT) => ReactNode;
}

// Both the detail and edit screens must wait for a successful load. Never render
// a blank edit form that could overwrite an existing item after a failed GET.
export default function PostLoader({id, children}: Props) {
    const [item, setItem] = useState<PostT>();
    const [error, setError] = useState("");
    const [attempt, setAttempt] = useState(0);
    useEffect(() => {
        const controller = new AbortController();
        getPostById(id, controller.signal)
            .then(post => { if (!controller.signal.aborted) setItem(post); })
            .catch(error => { if (!controller.signal.aborted) setError(error.message); });
        return () => controller.abort();
    }, [id, attempt]);

    if (error) return (
        <div role="alert">
            <p>{error}</p>
            <button onClick={() => { setError(""); setAttempt(n => n + 1); }}>Try again</button>
            <Link to="/blog">Browse all items</Link>
        </div>
    );
    if (!item) return <p role="status">Loading item…</p>;
    return <>{children(item)}</>;
}
