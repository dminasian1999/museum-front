import {useState} from "react";
import {Link, useLocation} from "react-router-dom";
import {PostT} from "../../utils/types";
import {categories, defaultPic} from "../../utils/constants";
import {itemDates, validImageUrl} from "./postHelpers";

export default function PostCard({post}: {post: PostT}) {
    const {pathname, search} = useLocation();
    const [broken, setBroken] = useState(false);
    const cover = post.gallery?.find(validImageUrl);
    const fallback = categories.find(item => item.cat === post.category)?.pic || defaultPic;
    const commentCount = post.comments?.length ?? 0;
    const dates = itemDates(post);
    const to = `/post/${encodeURIComponent(post.id)}`;
    const state = {results: pathname + search};

    return (
        <article className="catalog-card">
            <Link to={to} state={state}>
                <div className="catalog-cover">
                    <img src={broken || !cover ? fallback : cover} alt="" referrerPolicy="no-referrer"
                         onError={() => setBroken(true)} loading="lazy"/>
                </div>
                <div className="catalog-summary">
                    {post.category && <span className="catalog-kicker">{post.category}</span>}
                    <h2>{post.title || "Untitled"}</h2>
                    {dates && <span>{dates}</span>}
                    <p>{post.description}</p>
                </div>
            </Link>
            <Link className="catalog-discussion" to={to + "#comments"} state={state}>
                {commentCount} {commentCount === 1 ? "comment" : "comments"}
                <span className="visually-hidden"> on {post.title}</span>
            </Link>
        </article>
    );
}
