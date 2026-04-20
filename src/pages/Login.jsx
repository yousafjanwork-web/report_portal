import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ADMIN_CREDENTIALS } from "../data/mockData";
import zaheenlogo from "../../public/images/zaheenlogo.png";

const Login = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();
    if (!userName || !password) {
      setError("Please enter both username and password");
      return;
    }
    setLoading(true);
    setError("");

    setTimeout(() => {
      if (
        userName === ADMIN_CREDENTIALS.username &&
        password === ADMIN_CREDENTIALS.password
      ) {
        localStorage.setItem("zaheen_auth", true);
        navigate("/dashboard");
      } else {
        setError("Your username or password is incorrect. Please try again.");
        setLoading(false);
      }
    }, 500);
  }

  return (
    <div className="min-h-screen flex bg-slate-100">
      {/* 🔥 LEFT SIDE (Only on large screens) */}
      <div className="hidden lg:flex w-1/2 bg-blue-600 text-white items-center justify-center p-10">
        <div className="max-w-md text-center">
          <img
            src={zaheenlogo}
            alt="Zaheen Logo"
            className="w-24 h-24 mx-auto mb-6 bg-white rounded-xl p-2"
          />
          <h1 className="text-3xl font-bold mb-2">Zaheen Portal</h1>
          <p className="text-blue-100">
            Manage subscriptions, users, and reports in one place.
          </p>
        </div>
      </div>

      {/* 🔹 RIGHT SIDE (Login Form) */}
      <div className="flex w-full lg:w-1/2 justify-center items-center px-4 sm:px-6">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-10">
          {/* Logo (only for mobile/tablet) */}
          <div className="mb-6 text-center lg:hidden">
            <img
              src={zaheenlogo}
              alt="Zaheen Logo"
              className="w-16 h-16 mx-auto mb-2"
            />
            <h1 className="text-xl font-bold text-slate-800">Zaheen Portal</h1>
            <p className="text-slate-500 text-sm mt-1">
              Sign in to your admin account
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4 sm:space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Username
              </label>
              <input
                type="text"
                placeholder="Enter username"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl text-sm
                           focus:outline-none focus:ring-2 focus:ring-blue-500
                           bg-slate-50"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl text-sm
                           focus:outline-none focus:ring-2 focus:ring-blue-500
                           bg-slate-50"
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-100 text-red-600 text-xs px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold
                         py-3 rounded-xl shadow-md transition
                         disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-6 pt-4 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-400">Internal Admin Access Only</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
