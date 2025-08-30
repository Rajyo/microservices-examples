import React from "react";

const AuthForm = ({
  handleSubmit,
  username,
  setUsername,
  password,
  setPassword,
  title,
}) => {
  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="flex flex-col">
        <label className="text-sm" htmlFor="username">
          Username
        </label>
        <input
          type="text"
          placeholder="enter username"
          value={username}
          required
          onChange={(e) => setUsername(e.target.value)}
          className="border border-gray-300 rounded-md p-2"
        />
      </div>
      <div className="flex flex-col">
        <label className="text-sm" htmlFor="password">
          Password
        </label>
        <input
          type="password"
          placeholder="enter password"
          value={password}
          required
          onChange={(e) => setPassword(e.target.value)}
          className="border border-gray-300 rounded-md p-2"
        />
      </div>
      <button
        className="bg-blue-500 hover:bg-blue-600 text-white rounded-md p-2 cursor-pointer"
        type="submit"
      >
        {title}
      </button>
    </form>
  );
};

export default AuthForm;
