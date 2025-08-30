import React, { useState } from "react";
import axios from "axios";

function PostForm({ token }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsCreating(true);
    try {
      await axios.post(
        "http://localhost:8001/posts",
        { title, content },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert("Post created");
      setTitle("");
      setContent("");
      window.location.reload();
    } catch (error) {
      alert("Failed to create post");
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <input
        type="text"
        placeholder="Title"
        value={title}
        required
        onChange={(e) => setTitle(e.target.value)}
        className="border border-gray-300 rounded-md p-2"
      />
      <textarea
        placeholder="Content"
        value={content}
        required
        onChange={(e) => setContent(e.target.value)}
        className="border border-gray-300 rounded-md p-2"
      />
      <button
        disabled={isCreating}
        type="submit"
        className="bg-blue-500 hover:bg-blue-600 text-white rounded-md p-1 cursor-pointer"
      >
        {isCreating ? "Creating..." : "Create Post"}
      </button>
    </form>
  );
}

export default PostForm;
