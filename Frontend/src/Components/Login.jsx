import { useState } from "react";
import axios from "axios";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/token/", {
        username,
        password,
      });
      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);
      window.location.href = "/products"; // redirige après connexion
    } catch (error) {
      alert("Identifiants invalides");
    }
  };

 return (
    <div>
      <h1 className="text-3xl font-bold underline text-center">Login</h1>
      <form onSubmit={handleLogin}
        className="w-[50%] mx-auto mt-4 py-10 px-6 border rounded-3xl text-xl bg-blue-900 text-white"
      >
        <label htmlFor="username">Username</label>
        <input
          type="text"
          id="username"
          name="username"
          onChange={(e) => setUsername(e.target.value)}
          className="bg-white mx-2 my-4 rounded text-black"
        />
        <br />
        <label htmlFor="password">Password </label>
        <input
          type="password"
          id="password"
          name="password"
          onChange={(e) => setPassword(e.target.value)}
          className="bg-white mx-2 my-4 rounded text-black"
        />
        <br />
        <button
          type="submit"
          className="bg-amber-400 hover:bg-amber-500 px-4 py-1 rounded m-4"
        >
          Sign in
        </button>
      </form>
    </div>
  );
}
export default Login;

  