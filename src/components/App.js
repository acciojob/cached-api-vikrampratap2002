
import React, { useState, useEffect, useMemo } from "react";
import "regenerator-runtime/runtime";
import './../styles/App.css';

const App = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [userId, setUserId] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPosts() {
      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/posts',
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error('Failed to fetch posts');
        }

        const data = await response.json();
        setPosts(data);
      } catch (error) {
        if (error.name !== 'AbortError') {
          setError(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchPosts();

    return () => controller.abort();
  }, []);

  const filteredPosts = useMemo(() => {
    if (!userId) return posts;

    return posts.filter(
      post => post.userId === Number(userId)
    );
  }, [posts, userId]);

  return (
    <div>
      <h1>Cached API Data</h1>

      <label>
        Filter by User ID:
        <input
          type="number"
          value={userId}
          onChange={e => setUserId(e.target.value)}
          placeholder="Enter user ID"
        />
      </label>

      {loading ? (
        <p>Loading data...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <div>
          <h2>Posts</h2>

          {filteredPosts.length > 0 ? (
            filteredPosts.map(post => (
              <div key={post.id}>
                <h3>{post.title}</h3>
                <p>{post.body}</p>
                <hr />
              </div>
            ))
          ) : (
            <p>No posts found.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default App;
