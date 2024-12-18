import { createSlice } from "@reduxjs/toolkit";
import { addComment, addPost, deletePost, fetchPosts, updatePost } from "../api/postActions";
import { PostT } from "../../utils/types";

type PostState = {
    posts: PostT[];
    loading: boolean;
    errorMessage: string | null;
};

const initialState: PostState = {
    posts: [],
    loading: false,
    errorMessage: null,
};

const postSlice = createSlice({
    name: "posts",
    initialState,
    reducers: {
        cleanPosts: () => ({
            posts: [] as PostT[],
            loading: false,
            errorMessage: null }),
    },
    // extraReducers: (builder) => {
    //     builder
    //         .addCase(fetchPosts.fulfilled, (state, action) => {
    //             state.posts = action.payload; // Set the posts to fetched data
    //             state.loading = false;         // Set loading to false
    //             state.errorMessage = null;     // Clear any previous error
    //         })
    //         .addCase(fetchPosts.pending, (state) => {
    //             state.loading = true;          // Set loading to true while fetching
    //             state.errorMessage = null;     // Clear previous error
    //         })
    //         .addCase(fetchPosts.rejected, (state, action) => {
    //             state.loading = false;         // Set loading to false on rejection
    //             state.errorMessage = action.error.message || "Failed to fetch posts"; // Set error message
    //         })
    //
    //         .addCase(addPost.fulfilled, (state, action) => {
    //             state.posts.push(action.payload); // Add the new post
    //             state.loading = false;             // Set loading to false
    //             state.errorMessage = null;         // Clear any previous error
    //         })
    //         .addCase(addPost.pending, (state) => {
    //             state.loading = true;              // Set loading to true while adding post
    //             state.errorMessage = null;         // Clear any previous error
    //         })
    //         .addCase(addPost.rejected, (state, action) => {
    //             state.loading = false;             // Set loading to false on rejection
    //             state.errorMessage = action.error.message || "Failed to add post"; // Set error message
    //         })
    //
    //         .addCase(updatePost.fulfilled, (state, action) => {
    //             const index = state.posts.findIndex(post => post.id === action.payload.id);
    //             if (index !== -1) {
    //                 state.posts[index] = action.payload; // Update the existing post
    //             }
    //             state.loading = false;
    //             state.errorMessage = null;  // Clear any previous error
    //         })
    //         .addCase(updatePost.pending, (state) => {
    //             state.loading = true;            // Set loading to true while updating
    //             state.errorMessage = null;       // Clear any previous error
    //         })
    //         .addCase(updatePost.rejected, (state, action) => {
    //             state.loading = false;           // Set loading to false on rejection
    //             state.errorMessage = action.error.message || "Failed to update post"; // Set error message
    //         })
    //
    //         .addCase(deletePost.fulfilled, (state, action) => {
    //             state.posts = state.posts.filter(post => post.id !== action.payload.id); // Remove post by ID
    //             state.loading = false;            // Set loading to false after deletion
    //             state.errorMessage = null;        // Clear any previous error
    //         })
    //         .addCase(deletePost.pending, (state) => {
    //             state.loading = true;             // Set loading to true while deleting
    //             state.errorMessage = null;        // Clear any previous error
    //         })
    //         .addCase(deletePost.rejected, (state, action) => {
    //             state.loading = false;            // Set loading to false on rejection
    //             state.errorMessage = action.error.message || "Failed to delete post"; // Set error message
    //         })
    //
    //         .addCase(addComment.fulfilled, (state, action) => {
    //             const index = state.posts.findIndex(post => post.id === action.payload.id);
    //             if (index !== -1) {
    //                 state.posts[index] = action.payload; // Update the post with new comments
    //             }
    //             state.loading = false;             // Set loading to false
    //             state.errorMessage = null;         // Clear any previous error
    //         })
    //         .addCase(addComment.pending, (state) => {
    //             state.loading = true;             // Set loading to true while adding comment
    //             state.errorMessage = null;        // Clear any previous error
    //         })
    //         .addCase(addComment.rejected, (state, action) => {
    //             state.loading = false;            // Set loading to false on rejection
    //             state.errorMessage = action.error.message || "Failed to add comment"; // Set error message
    //         });
    // },
});

export const { cleanPosts } = postSlice.actions;
export default postSlice.reducer;
