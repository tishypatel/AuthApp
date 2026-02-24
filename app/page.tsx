import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "./api/auth/[...nextauth]/route";

export default async function LandingPage() {
  // Check if the user is currently logged in
  const session = await getServerSession(authOptions);

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center text-center px-4 text-black border-t-8 border-blue-600">
      <div className="max-w-3xl space-y-8">
        <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 sm:text-6xl">
          Secure Authentication, <br />
          <span className="text-blue-600">Simplified.</span>
        </h1>
        
        <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
          A full-stack authentication boilerplate utilizing Next.js App Router, NextAuth v4, Supabase, and Prisma.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
          {session ? (
            <Link 
              href="/dashboard" 
              className="px-8 py-3 text-white bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition shadow-md"
            >
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link 
                href="/login" 
                className="px-8 py-3 text-white bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition shadow-md"
              >
                Sign In
              </Link>
              <Link 
                href="/register" 
                className="px-8 py-3 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg font-semibold transition"
              >
                Create Account
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}