import {usePostMutation} from "./Post/usePostMutation";
import {useState} from "react";
import {Link} from "react-router-dom";
import type {CommentT, PostT} from "../utils/types";
import {useAppSelector} from "../app/hooks";
import {addComment, deleteComment} from "../features/api/postActions";
import {canManagePosts, formatDate} from "./Post/postHelpers";

export default function CommentCard({post}: {post: PostT}) {
    const [message, setMessage] = useState("");
    const [comments, setComments] = useState(post.comments ?? []);
    const [visible, setVisible] = useState(3);
    const {save, error, pending} = usePostMutation();
    const [notice, setNotice] = useState("");
    const user = useAppSelector(state => state.user.profile);
    const token = useAppSelector(state => state.token);

    function submit(comment?: CommentT) {
        if (comment && !window.confirm("Delete this comment? This cannot be undone.")) return;
        setNotice("");
        save(signal => {
            if (comment) return deleteComment(comment, post.id, token, signal);
            if (!message.trim()) throw new Error("Write a comment before posting.");
            return addComment(post.id, user.login, message.trim(), token, signal);
        }, updated => {
            setComments(updated.comments ?? []);
            if (!comment) setMessage("");
            setNotice(comment ? "Comment deleted." : "Comment posted.");
        });
    }

    return (
        <section id="comments" tabIndex={-1} className="catalog-comments">
            <h2>Comments ({comments.length})</h2>
            {token ? (
                <form onSubmit={event => { event.preventDefault(); submit(); }}>
                    <label>Add a comment
                        <textarea maxLength={2000} rows={3} required value={message} disabled={pending}
                                  onChange={event => setMessage(event.target.value)}/>
                    </label>
                    <button className="catalog-primary" disabled={pending}>Post comment</button>
                </form>
            ) : (
                <p><Link to="/login" state={{from: `/post/${encodeURIComponent(post.id)}`}}>Sign in</Link> to comment.</p>
            )}
            {error && <p role="alert">{error}</p>}
            {notice && <p role="status">{notice}</p>}
            <ul>
                {comments.slice().reverse().slice(0, visible).map((comment, index) => (
                    <li key={`${comment.dateCreated}-${index}`}>
                        <strong>{comment.author?.split("@")[0] || "Visitor"}</strong>
                        <small>{formatDate(comment.dateCreated)}</small>
                        <p className="catalog-copy">{comment.message}</p>
                        {token && canManagePosts(user.roles) && (
                            <button disabled={pending} onClick={() => submit(comment)}>Delete comment</button>
                        )}
                    </li>
                ))}
            </ul>
            {comments.length > visible && (
                <button onClick={() => setVisible(visible + 3)}>Show more comments</button>
            )}
        </section>
    );
}
