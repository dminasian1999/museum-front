import {usePostMutation} from "./usePostMutation";
import type {FormEvent} from "react";
import {Link, Navigate, useNavigate, useParams} from "react-router-dom";
import {addPost, updatePost} from "../../features/api/postActions";
import {useAppSelector} from "../../app/hooks";
import {categories} from "../../utils/constants";
import type {NewPostT, PostT} from "../../utils/types";
import Materials from "./Materials";
import {canManagePosts, validImageUrl} from "./postHelpers";
import PostLoader from "./PostLoader";
import "../catalog.css";

const fields = ["creator", "shape", "provenance", "dimensions"] as const;
const categoryOptions = categories.map(({cat}) => cat);

function postData(form: HTMLFormElement): NewPostT {
    const data = new FormData(form);
    const read = (key: string) => String(data.get(key) || "").trim();
    const title = read("title");
    const description = read("description");
    const category = read("category");
    const dateFrom = read("dateFrom") || undefined;
    const dateTo = read("dateTo") || undefined;
    const gallery = read("gallery").split("\n").map(line => line.trim()).filter(Boolean);

    if (!title || !description || !category) throw new Error("Enter a title, description and category.");
    if (dateFrom && dateTo && dateTo < dateFrom) {
        throw new Error("Choose an end date on or after the start date.");
    }
    if (gallery.length > 20 || !gallery.every(validImageUrl)) {
        throw new Error("Enter up to 20 HTTPS image links, each up to 2,048 characters long.");
    }
    if (new Set(gallery).size !== gallery.length) throw new Error("Remove duplicate image links.");
    return {
        title, category, dateFrom, dateTo, description, gallery,
        century: read("century") ? Number(read("century")) : undefined,
        creator: read("creator"),
        dimensions: read("dimensions"),
        shape: read("shape"),
        provenance: read("provenance"),
        materials: data.getAll("materials").map(String),
    };
}

function Editor({post}: {post?: PostT}) {
    const navigate = useNavigate();
    const login = useAppSelector(state => state.user.profile.login);
    const token = useAppSelector(state => state.token);
    const {save, error, pending: saving} = usePostMutation();

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = event.currentTarget;
        save(signal => {
            const entry = postData(form);
            return post ? updatePost(post.id, token, entry, signal) : addPost(login, token, entry, signal);
        }, saved => {
            navigate(`/post/${encodeURIComponent(saved.id)}`, {
                replace: true,
                state: {notice: post ? "Changes saved." : "Post published."},
            });
        });
    }

    return (
        <form onSubmit={submit}>
            <fieldset disabled={saving}>
                <label>Title (required)
                    <input name="title" required maxLength={200} defaultValue={post?.title}/>
                </label>
                <label>Description (required)
                    <textarea name="description" required rows={6} maxLength={20000} defaultValue={post?.description}/>
                </label>
                <div className="catalog-fields">
                    <label>Category (required)
                        <select name="category" required defaultValue={post?.category || ""}>
                            <option value="">Choose a category</option>
                            {post?.category && !categoryOptions.includes(post.category) && <option>{post.category}</option>}
                            {categoryOptions.map(cat => <option key={cat}>{cat}</option>)}
                        </select>
                    </label>
                    {fields.map(key => (
                        <label key={key}>{key[0].toUpperCase() + key.slice(1)}
                            <input name={key} maxLength={250} defaultValue={post?.[key]}/>
                        </label>
                    ))}
                    <label>Century<input type="number" name="century" min="-100" max="100" defaultValue={post?.century}/></label>
                    <label>From<input type="date" name="dateFrom" defaultValue={post?.dateFrom}/></label>
                    <label>To<input type="date" name="dateTo" defaultValue={post?.dateTo}/></label>
                </div>
                <Materials selected={post?.materials ?? []}/>
                <label>Gallery
                    <textarea name="gallery" rows={4} aria-describedby="gallery-help"
                              defaultValue={post?.gallery?.join("\n")}/>
                </label>
                <p id="gallery-help">Add up to 20 HTTPS image links, one per line. The first image is the cover.
                    Remove a line to remove that image when you save.</p>
                {error && <p role="alert">{error}</p>}
                <button type="submit" className="catalog-primary">{saving ? "Saving…" : "Save post"}</button>
                {!saving && <Link to={post ? `/post/${encodeURIComponent(post.id)}` : "/profile?view=posts"}>Cancel</Link>}
            </fieldset>
        </form>
    );
}

export default function PostEdit() {
    const {id} = useParams();
    const token = useAppSelector(state => state.token);
    const roles = useAppSelector(state => state.user.profile.roles);
    if (!token) return <Navigate replace to="/login"/>;
    if (!canManagePosts(roles)) return <Navigate replace to="/profile"/>;
    return (
        <section className="catalog catalog-editor">
            <h1>{id ? "Edit post" : "Create a post"}</h1>
            {id
                ? <PostLoader key={id} id={id}>{post => <Editor post={post}/>}</PostLoader>
                : <Editor/>}
        </section>
    );
}
