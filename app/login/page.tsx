"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleCredentialsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (res?.error) {
      setError("Invalid email or password");
    } else {
      router.push("/");
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100 text-black">
      <div className="p-8 bg-white rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
        
        {/* OAuth Buttons */}
        <div className="flex flex-col gap-3 mb-6">
          <button 
            onClick={() => signIn("github", { callbackUrl: "/" })}
            className="w-full bg-gray-900 text-white p-2 rounded hover:bg-gray-800 transition flex items-center justify-center gap-2"
          >
            Sign in with GitHub
          </button>
          
          <button 
            onClick={() => signIn("google", { callbackUrl: "/" })}
            className="w-full border border-gray-300 bg-white text-gray-700 p-2 rounded hover:bg-gray-50 transition flex items-center justify-center gap-2"
          >
            Sign in with Google
          </button>
        </div>

        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">Or continue with email</span>
          </div>
        </div>
        
        {/* Credentials Form */}
        <form onSubmit={handleCredentialsSubmit}>
          {error && <p className="text-red-500 mb-4 text-sm text-center">{error}</p>}

          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border p-2 rounded" 
              required 
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium mb-1">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border p-2 rounded" 
              required 
            />
          </div>

          <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}