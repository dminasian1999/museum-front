import {fetchWithTimeout} from "./fetchWithTimeout";
import {CommentT, NewPostT, PostT, QueryT} from "../../utils/types";
import {baseUrlBlog} from "../../utils/constants";

interface RequestOptions {
    method?: "POST" | "GET" | "PUT" | "DELETE";
    token?: string;
    body?: unknown;
    signal?: AbortSignal;
}

const errors: Record<number, string> = {
    400: "Check the fields and date range, then try again.",
    401: "Your sign-in has expired. Sign in again to continue.",
    403: "You do not have permission to make this change.",
    404: "This item could not be found. It may have been removed.",
    409: "This item has changed. Reload to see the latest version.",
    413: "This entry is too large. Shorten it and try again.",
    429: "Too many requests. Please wait a moment and try again.",
};

function validPost(post: Partial<PostT> | null) {
    return post && typeof post.id === "string" && post.id
        && (post.materials == null || Array.isArray(post.materials))
        && (post.gallery == null || Array.isArray(post.gallery))
        && (post.comments == null || Array.isArray(post.comments));
}

async function request<T>(path: string, {method = "GET", token, body, signal}: RequestOptions = {}): Promise<T> {
    try {
        const response = await fetchWithTimeout(`${baseUrlBlog}/${path}`, {
            method,
            credentials: "omit",
            redirect: "error",
            cache: "no-store",
            headers: {
                ...(token && {Authorization: token}),
                ...(body !== undefined && {"Content-Type": "application/json"}),
            },
            body: JSON.stringify(body),
            signal,
        });
        if (!response.ok) {
            throw new Error(errors[response.status] || "The museum service is unavailable. Please try again later.");
        }
        const data = await response.json();
        const list = path === "posts" || path.startsWith("post/search/");
        if (list !== Array.isArray(data) || !(list ? data : [data]).every(validPost)) {
            throw new Error("The museum service returned incomplete item data.");
        }
        return data;
    } catch (error) {
        if (error instanceof TypeError || error instanceof SyntaxError) {
            throw new Error("Could not reach the museum service. Check your connection and try again.");
        }
        throw error;
    }
}

export const fetchPosts = (signal?: AbortSignal) => request<PostT[]>("posts", {method: "POST", signal});

export const getPostById = (id: string, signal?: AbortSignal) =>
    request<PostT>(`post/${encodeURIComponent(id)}`, {signal});

export const addPost = (login: string, token: string, body: NewPostT, signal?: AbortSignal) =>
    request<PostT>(`post/${encodeURIComponent(login)}`, {method: "POST", token, body, signal});

export const updatePost = (id: string, token: string, body: NewPostT, signal?: AbortSignal) =>
    request<PostT>(`post/${encodeURIComponent(id)}`, {method: "PUT", token, body, signal});

export const deletePost = (id: string, token: string, signal?: AbortSignal) =>
    request<PostT>(`post/${encodeURIComponent(id)}`, {method: "DELETE", token, signal});

export const searchPost = (field: string, asc: boolean, query: QueryT, signal?: AbortSignal, limit?: number) =>
    request<PostT[]>(`post/search/${encodeURIComponent(field)}/${asc}${limit ? `?limit=${limit}` : ""}`, {method: "POST", body: query, signal});

export const addComment = (id: string, login: string, message: string, token: string, signal?: AbortSignal) =>
    request<PostT>(`post/${encodeURIComponent(id)}/comment/${encodeURIComponent(login)}`,
        {method: "PUT", token, signal, body: {message}});

export const deleteComment = ({message, dateCreated}: CommentT, id: string, token: string, signal?: AbortSignal) =>
    request<PostT>(`post/${encodeURIComponent(id)}/comment`, {method: "DELETE", token, signal, body: {message, dateCreated}});
