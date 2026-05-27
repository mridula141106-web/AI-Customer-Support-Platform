import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {

    e.preventDefault();

    navigate("/dashboard");

  };

  return (

    <div className="flex justify-center items-center h-screen bg-gray-200">

      <div className="bg-white p-10 rounded-2xl shadow-lg w-96">

        <h1 className="text-3xl font-bold text-center mb-10">
          Login
        </h1>

        <form onSubmit={handleLogin} className="flex flex-col gap-6">

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border p-4 rounded-lg outline-none"
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border p-4 rounded-lg outline-none"
          />

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-lg text-xl"
          >
            Login
          </button>

        </form>

      </div>

    </div>

  );

}

export default Login;