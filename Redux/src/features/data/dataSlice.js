import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// API URLs
const POSTS_API = "https://jsonplaceholder.typicode.com/posts";
const USERS_API = "https://jsonplaceholder.typicode.com/users";
const TODOS_API = "https://jsonplaceholder.typicode.com/todos";

// 🟡 GET: Fetch Posts
export const fetchPosts = createAsyncThunk("data/fetchPosts", async () => {
  const res = await axios.get(POSTS_API);
  return res.data.slice(0, 5);
});

// 🟡 GET: Fetch Users
export const fetchUsers = createAsyncThunk("data/fetchUsers", async () => {
  const res = await axios.get(USERS_API);
  return res.data.slice(0, 5);
});

// 🟡 GET: Fetch Todos
export const fetchTodos = createAsyncThunk("data/fetchTodos", async () => {
  const res = await axios.get(TODOS_API);
  return res.data.slice(0, 5);
});

// 🟢 POST: Create New Post
export const createPost = createAsyncThunk(
  "data/createPost",
  async (newPostData) => {
    const response = await axios.post(POSTS_API, newPostData);
    return response.data;
  }
);

export const deletePost = createAsyncThunk("data/deletePost", async (id) => {
  await axios.delete(`https://jsonplaceholder.typicode.com/posts/${id}`);
  return id; // return the deleted post id
});


export const updatePost = createAsyncThunk(
  "data/updatePost",
  async ({ id, updatedData }) => {
    const response = await axios.put(
      `https://jsonplaceholder.typicode.com/posts/${id}`,
      updatedData
    );
    return response.data; // returns updated post
  }
);



const dataSlice = createSlice({
  name: "data",
  initialState: {
    posts: [],
    users: [],
    todos: [],
    loading: false,
    error: null,

    // POST-specific
    createPostStatus: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
    createdPost: null,

    deletePostStatus: "idle",
    updatePostStatus: "idle",
  },

  extraReducers: (builder) => {
    builder
      // 🔵 Fetch Posts
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // 🔵 Fetch Users
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // 🔵 Fetch Todos
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.todos = action.payload;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // 🟢 Create Post (POST)
      .addCase(createPost.pending, (state) => {
        state.createPostStatus = "loading";
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.createPostStatus = "succeeded";
        state.createdPost = action.payload;
        state.posts.unshift(action.payload); // insert new post at top
      })
      .addCase(createPost.rejected, (state, action) => {
        state.createPostStatus = "failed";
        state.error = action.error.message;
      })

      // 🔴 DELETE Post
      .addCase(deletePost.pending, (state) => {
        state.deletePostStatus = "loading";
      })
      .addCase(deletePost.fulfilled, (state, action) => {
        state.deletePostStatus = "succeeded";
        state.posts = state.posts.filter((post) => post.id !== action.payload);
      })
      .addCase(deletePost.rejected, (state, action) => {
        state.deletePostStatus = "failed";
        state.error = action.error.message;
      })

      // 🟡 UPDATE Post
      .addCase(updatePost.pending, (state) => {
        state.updatePostStatus = "loading";
      })
      .addCase(updatePost.fulfilled, (state, action) => {
        state.updatePostStatus = "succeeded";
        const index = state.posts.findIndex(
          (post) => post.id === action.payload.id
        );
        if (index !== -1) {
          state.posts[index] = action.payload;
        }
      })
      .addCase(updatePost.rejected, (state, action) => {
        state.updatePostStatus = "failed";
        state.error = action.error.message;
      });
  },
});

export default dataSlice.reducer;
