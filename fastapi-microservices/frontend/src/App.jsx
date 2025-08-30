import React, { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import PostForm from "./components/PostForm";
import PostList from "./components/PostList";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [showRegister, setShowRegister] = useState("Register");

  const handleLogin = (newToken) => {
    setToken(newToken);
    localStorage.setItem("token", newToken);
  };

  const handleLogout = () => {
    setToken(null);
    localStorage.removeItem("token");
  };

  return (
    <main className="flex flex-col gap-14 justify-center items-center bg-white sm:w-md w-full px-16 py-10 rounded-2xl shadow-xl">
      <h1 className="text-4xl tracking-tight font-bold">Blogging App</h1>
      <div className="flex flex-col gap-5 w-full">
        {!token ? (
          <div className="flex flex-col gap-10">
            <div className="grid grid-cols-2 border-black/20 rounded-xl overflow-hidden border-[1px] z-50 cursor-pointer">
              <p
                onClick={() => setShowRegister("Register")}
                className={`flex justify-center py-1 ${
                  showRegister === "Register" ? "bg-gray-300" : "opacity-50"
                }`}
              >
                Register
              </p>
              <p
                onClick={() => setShowRegister("Login")}
                className={`flex justify-center py-1 ${
                  showRegister === "Login" ? "bg-gray-300" : "opacity-50"
                }`}
              >
                Login
              </p>
            </div>
            <div>
              {showRegister === "Register" ? (
                <Register onSwitch={() => setShowRegister("Login")} />
              ) : (
                <Login onLogin={handleLogin} />
              )}
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-10">
            <button onClick={handleLogout} className="bg-red-500 hover:bg-red-700 text-white rounded-md p-1 cursor-pointer">Logout</button>
            <PostForm token={token} />
            <PostList token={token} />
          </div>
        )}
      </div>
    </main>
  );
}

export default App;
