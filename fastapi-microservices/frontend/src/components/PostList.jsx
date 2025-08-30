import React, { useState, useEffect } from "react";
import axios from "axios";

function PostList({ token }) {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await axios.get("http://localhost:8001/posts", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPosts(response.data);
      } catch (error) {
        console.error("Failed to fetch posts");
      }
    };
    fetchPosts();
  }, [token]);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8001/posts/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPosts(posts.filter((post) => post.id !== id));
    } catch (error) {
      alert("Failed to delete post");
    }
  };

  return (
    <ul className="flex flex-col gap-5">
      {posts.map((post) => (
        <li
          key={post.id}
          className="flex flex-col shadow-md shadow-black/50 p-4 rounded-md gap-2"
        >
          <div className="flex justify-between">
            <h3 className="font-bold text-lg tracking-tight">{post.title}</h3>
            <button
              onClick={() => handleDelete(post.id)}
              className="bg-red-500 hover:bg-red-700 text-xs text-white rounded-md p-1.5 cursor-pointer"
            >
              Delete
            </button>
          </div>
          <p className="text-sm tracking-tight text-gray-600">{post.content}</p>
        </li>
      ))}
    </ul>
  );
}

export default PostList;
