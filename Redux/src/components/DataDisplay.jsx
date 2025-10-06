// Step 3: Component to dispatch and show data
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts, fetchUsers, fetchTodos } from '../features/data/dataSlice';

const DataDisplay = () => {
  const dispatch = useDispatch();
  const { posts, users, todos, loading, error } = useSelector((state) => state.data);

  useEffect(() => {
    // Dispatch async thunks
    dispatch(fetchPosts());
    dispatch(fetchUsers());
    dispatch(fetchTodos());
  }, [dispatch]);

  return (
    <div style={{ padding: '20px' }}>
      <h2>📦 Data Display</h2>

      {loading && <p style={{backgroundColor:"red"}}>Loading...</p>}
      {error && <p>Error: {error}</p>}

      <h3>📝 Posts</h3>
      <ul>{posts.map((post) => <li key={post.id}>{post.title}</li>)}</ul>

      <h3>👤 Users</h3>
      <ul>{users.map((user) => <li key={user.id}>{user.name}</li>)}</ul>

      <h3>✅ Todos</h3>
      <ul>{todos.map((todo) => <li key={todo.id}>{todo.title}</li>)}</ul>
    </div>
  );
};

export default DataDisplay;
