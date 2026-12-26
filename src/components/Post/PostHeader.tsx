import {usePostMutation} from "./usePostMutation";
import {Link, useNavigate} from "react-router-dom";
import {useAppSelector} from "../../app/hooks";
import {deletePost} from "../../features/api/postActions";
import type {PostT} from "../../utils/types";
import {canManagePosts} from "./postHelpers";

export default function PostHeader({post}: {post: PostT}) {
    const token = useAppSelector(state => state.token);
    const roles = useAppSelector(state => state.user.profile.roles);
    const navigate = useNavigate();
    const {save, error, pending: deleting} = usePostMutation();

    function remove() {
        if (!window.confirm(`Delete “${post.title}” and all its comments? This cannot be undone.`)) return;
        save(signal => deletePost(post.id, token, signal), () => navigate("/profile?view=posts", {replace: true}));
    }

    if (!token || !canManagePosts(roles)) return null;
    return (
        <div className="catalog-actions">
            <Link to={`/post/edit/${encodeURIComponent(post.id)}`}>Edit post</Link>
            <button disabled={deleting} onClick={remove}>{deleting ? "Deleting…" : "Delete post"}</button>
            {error && <p role="alert">{error}</p>}
        </div>
    );
}
