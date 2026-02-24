"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

// A reusable SVG spinner to keep our button code clean
const LoadingSpinner = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg className={`animate-spin ${className}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  
  // Track loading states individually
  const [isCredentialsLoading, setIsCredentialsLoading] = useState(false);
  const [isGithubLoading, setIsGithubLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  // If ANY of these are true, we want to disable all inputs
  const isAnyLoading = isCredentialsLoading || isGithubLoading || isGoogleLoading;

  const handleCredentialsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCredentialsLoading(true);
    setError("");

    const res = await signIn("credentials", { email, password, redirect: false });

    if (res?.error) {
      setError("Invalid email or password");
      setIsCredentialsLoading(false); 
    } else {
      router.push("/dashboard");
    }
  };

  const handleGithubSignIn = async () => {
    setIsGithubLoading(true);
    await signIn("github", { callbackUrl: "/dashboard" });
    // We don't set it to false here because the browser will navigate away to GitHub
  };

  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true);
    await signIn("google", { callbackUrl: "/dashboard" });
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100 text-black">
      <div className="p-8 bg-white rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
        
        {/* OAuth Buttons */}
        <div className="flex flex-col gap-3 mb-6">
          <button 
            onClick={handleGithubSignIn}
            disabled={isAnyLoading}
            className="w-full bg-gray-900 text-white p-2 rounded hover:bg-gray-800 transition flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed h-10"
          >
            {isGithubLoading ? <LoadingSpinner className="h-5 w-5 text-white" /> : "Sign in with GitHub"}
          </button>
          
          <button 
            onClick={handleGoogleSignIn}
            disabled={isAnyLoading}
            className="w-full border border-gray-300 bg-white text-gray-700 p-2 rounded hover:bg-gray-50 transition flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed h-10"
          >
            {isGoogleLoading ? <LoadingSpinner className="h-5 w-5 text-gray-500" /> : "Sign in with Google"}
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
              disabled={isAnyLoading}
              className="w-full border p-2 rounded disabled:bg-gray-100 disabled:text-gray-400 focus:ring-2 focus:ring-blue-500 outline-none" 
              required 
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium mb-1">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isAnyLoading}
              className="w-full border p-2 rounded disabled:bg-gray-100 disabled:text-gray-400 focus:ring-2 focus:ring-blue-500 outline-none" 
              required 
            />
          </div>

          <button 
            type="submit" 
            disabled={isAnyLoading}
            className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition flex justify-center items-center disabled:bg-blue-400 h-10"
          >
            {isCredentialsLoading ? <LoadingSpinner className="h-5 w-5 text-white" /> : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}