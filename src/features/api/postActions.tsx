import {CommentT, NewPostT, PostT, QueryT} from "../../utils/types";
import {baseUrlBlog} from "../../utils/constants";

export const fetchPosts = async (filters?: any) => {
    const response = await fetch(`${baseUrlBlog}/posts`, {
        method: 'Post',
        headers: {
            'Content-Type': 'application/json',
        },
        // Assuming you're sending filters as query parameters
        body: JSON.stringify(filters),
    });

    if (!response.ok) throw new Error(`Failed: ${response.statusText}`);
    return response.json();
};


export const getPostById = async (postId: string) => {
    const response = await fetch(`${baseUrlBlog}/post/${postId}`);
    if (!response.ok) throw new Error(`Failed: ${response.statusText}`);
    const res: PostT = await response.json();
    return res;
};


export const uploadFiles = async (files: File[], token: string) => {
    const formData = new FormData();

    // Append each file using the same key: "files"
    for (const file of files) {
        formData.append("files", file); // multiple entries for the same key
    }

    const response = await fetch(`${baseUrlBlog}/post/file/upload`, {
        method: "POST",
        body: formData, // ✅ don't set Content-Type
        headers: {
            // "Content-Type": "application/json",
            "Authorization": token,
        },
    });

    if (!response.ok) {
        throw new Error("Upload failed");
    }

    return await response.json(); // should be a list of uploaded file URLs
};

export const addPost = async (login: string, token: string, newPost: NewPostT) => {
    const response = await fetch(`${baseUrlBlog}/post/${login}`, {
        method: 'POST',
        headers: {
            "Content-Type": "application/json",
            "Authorization": token,
        },
        body: JSON.stringify(newPost),
    });

    if (!response.ok) {
        throw new Error(`Failed to add post: ${response.statusText}`);
    }

    return await response.json(); // Parse and return the JSON response
};


export const updatePost = async (login: string, token: string, newPost: PostT) => {
    const response = await fetch(`${baseUrlBlog}/post/${newPost.id}`, {
        method: 'PUT',
        headers: {
            "Content-Type": "application/json",
            "Authorization": token,
        },
        body: JSON.stringify(newPost),
    })
    if (!response.ok) {
        throw new Error(`Failed to add post: ${response.statusText}`);
    }
    return await response.json();
};


export const deletePost = async (id: string, token: string) => {
    const response = await fetch(`${baseUrlBlog}/post/${id}`, {
        method: 'DELETE',
        headers: {
            "Content-Type": "application/json",
            "Authorization": token,
        },
    })
    if (!response.ok) {
        throw new Error(`Failed to delete post: ${response.statusText}`);
    }

    const res: PostT = await response.json()
    return res;
};
export const searchPost = async (sortField: string, asc: boolean, query: QueryT) => {
    const response = await fetch(`${baseUrlBlog}/post/search/${sortField}/${asc}`, {
        method: 'POST',
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(query),

    });
    if (!response.ok) throw new Error(`Failed: ${response.statusText}`);
    const res: PostT[] = await response.json();
    return res;
};
export const addComment = async (comment: CommentT, token: string) => {
    const response = await fetch(`${baseUrlBlog}/post/${comment.postId}/comment/${comment.author}`, {
        method: 'PUT',
        headers: {
            "Content-Type": "application/json",
            "Authorization": token,
        },
        body: JSON.stringify({message: comment.message}),

    })
    if (!response.ok) {
        throw new Error(`Failed to add post: ${response.statusText}`);
    }

    const res: PostT = await response.json()
    return res;
};


export const deleteComment = async (comment: CommentT, id: string, token: string) => {
    const response = await fetch(`${baseUrlBlog}/post/${id}/comment`, {
        method: 'DELETE',
        headers: {
            "Content-Type": "application/json",
            "Authorization": token,
        },
        body: JSON.stringify({message: comment.message}),

    })
    if (!response.ok) {
        throw new Error(`Failed to delete comment: ${response.statusText}`);
    }

    const res: PostT = await response.json()
    return res;
};

