import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createPost } from '../features/data/dataSlice';

const PostForm = () => {
  const dispatch = useDispatch();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const postStatus = useSelector((state) => state.data.createPostStatus);
  const createdPost = useSelector((state) => state.data.createdPost);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title && body) {
      dispatch(createPost({ title, body }));
      setTitle('');
      setBody('');
    }
  };

  return (
    <div style={{ padding: '20px', border: '1px solid gray', marginTop: '20px' }}>
      <h3>📝 Create New Post</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ display: 'block', marginBottom: '10px' }}
        />
        <textarea
          placeholder="Body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          style={{ display: 'block', marginBottom: '10px' }}
        />
        <button type="submit">Create Post</button>
      </form>

      {postStatus === 'loading' && <p>Creating post...</p>}
      {postStatus === 'succeeded' && createdPost && (
        <p style={{ color: 'green' }}>✅ Post created with ID: {createdPost.id}</p>
      )}
      {postStatus === 'failed' && <p style={{ color: 'red' }}>❌ Failed to create post.</p>}
    </div>
  );
};

export default PostForm;
