import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../firebaseConfig";

const API_BASE =
  process.env.REACT_APP_API_BASE_URL || "http://localhost:8082";

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const redirectByRole = (role) => {
    if (role === "INTERN") navigate("/internship-plan");
    else if (role === "CLIENT") navigate("/contact");
    else navigate("/");
  };

  // 🔐 Backend Login
  const handleLogin = async () => {
    setError("");
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Invalid credentials");

      localStorage.setItem("authToken", data.token);
      localStorage.setItem("userRole", data.role);
      localStorage.setItem("userName", data.fullName || data.email);

      redirectByRole(data.role);
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  // 🔐 Google Login → Backend Sync
  const handleGoogleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      const res = await fetch(`${API_BASE}/api/auth/google`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: user.email,
          fullName: user.displayName,
          googleUid: user.uid,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error("Google login failed");

      localStorage.setItem("authToken", data.token);
      localStorage.setItem("userRole", data.role);
      localStorage.setItem("userName", data.fullName);

      redirectByRole(data.role);
    } catch (err) {
      console.error(err);
      setError("Google login failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-black via-gray-900 to-yellow-900 px-4">
      <div className="relative bg-[#0c0c0c]/90 border border-yellow-700/30 rounded-2xl p-6 w-full max-w-md text-white">

        <button
          onClick={() => navigate("/")}
          className="absolute top-3 right-3 text-yellow-400"
        >
          <X size={20} />
        </button>

        <h2 className="text-2xl font-semibold text-center mb-6 text-yellow-400">
          Welcome Back
        </h2>

        <div className="space-y-3">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-[#111] border border-yellow-700/30"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-[#111] border border-yellow-700/30"
          />

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-yellow-500 text-black py-2 rounded-lg font-semibold"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </div>

        <div className="mt-4 space-y-3">
          <button
            onClick={handleGoogleLogin}
            className="flex items-center justify-center gap-2 bg-white text-black py-2 rounded-lg"
          >
            <FcGoogle size={18} /> Login with Google
          </button>

          <p className="text-center text-sm text-gray-400">
            Don’t have an account?{" "}
            <span
              onClick={() => navigate("/signup")}
              className="text-yellow-400 cursor-pointer"
            >
              Sign Up
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
