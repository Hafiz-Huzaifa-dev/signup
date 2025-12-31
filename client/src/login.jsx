import React, { useState } from "react";
import axios from "axios"
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

function Login() {

  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate()

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function Sumbithandler(e) {
    e.preventDefault();

    setForm({
      email: "",
      password: "",
    });
    try {
      const res = await axios.post("http://localhost:3000/api/users/login", form, {
        headers: { "Content-Type": "application/json" }
      });
      console.log("Axios Response:", res);
      const data = res.data;
      if (data.success) {
        toast.success(data.message);

        navigate("/home");
      } else {
        toast.error(data.message);
      }
    } catch (error) {

      toast.error(error.response?.data?.message || "Kuch galat ho gaya!");
    }



  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-red-950 relative overflow-hidden">

      {/* GOLD GLOW ANIMATION BACKGROUND */}
      <div className="absolute w-[500px] h-[500px] bg-blue-600/20 blur-3xl rounded-full animate-pulse -top-32 -left-20"></div>
      <div className="absolute w-[500px] h-[500px] bg-blue-500/30 blur-3xl rounded-full animate-pulse delay-200 -bottom-32 -right-20"></div>

      {/* CARD */}
      <div className="w-full max-w-md p-8 rounded-2xl border  border-red-500/30 bg-blue-950/5 backdrop-blur-xl shadow-[0_0_25px_rgba(220,0,0,.4)]
      animate-slideUp">

        <h2 className="text-3xl font-bold text-center text-white mb-6 tracking-wide  ">
          LOGIN
        </h2>

        <form onSubmit={Sumbithandler} className="space-y-8">

          {/* Username */}

          {/* Email */}
          <div className="relative">
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full p-3 bg-transparent border-b border-red-500 text-white outline-none focus:border-red-400 transition peer"
            />
            <label className="text-white relative bottom-20">
              Email
            </label>
          </div>

          {/* Password */}
          <div className="relative">
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full p-3 bg-transparent border-b border-red-500 text-white outline-none focus:border-red-400 transition peer"
            />
            <label className="text-white relative bottom-20">
              Password
            </label>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-3 bg-red-500 text-white font-bold rounded-lg tracking-wide
            hover:bg-red-400 transition active:scale-95 shadow-[0_0_20px_rgba(255,50,50,.25)]"
          >
            Sign Up
          </button>

        </form>

        <p className="text-center text-sm text-gray-300 mt-6">
          i have no account
          <Link to="/" className="text-red-700 ml-1 hover:underline" href="#">sing in</Link>
        </p>

      </div>
    </div>
  );
}

export default Login;

