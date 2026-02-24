import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

export default async function Dashboard() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    redirect("/login");
  }

  const { name, email, image } = session.user;

  return (
    <div className="min-h-screen bg-gray-50 text-black p-8">
          <div className="min-h-screen bg-gray-50 text-black p-8">
      <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center bg-white p-6 rounded-xl shadow-sm mb-8">
          <div className="flex items-center gap-4">
            {/* Render the OAuth Profile Picture if it exists */}
            {image ? (
              <Image 
                src={image} 
                alt="Profile Picture" 
                width={64} 
                height={64} 
                className="rounded-full border-2 border-blue-500"
              />
            ) : (
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-xl">
                {name?.charAt(0) || "U"}
              </div>
            )}
            
            <div>
              <h1 className="text-2xl font-bold">Welcome back, {name}!</h1>
              <p className="text-gray-500">{email}</p>
            </div>
          </div>

          <Link 
            href="/api/auth/signout" 
            className="px-4 py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg transition font-medium"
          >
            Sign Out
          </Link>
        </header>

        {/* Dashboard Content Area */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 col-span-2">
            <h2 className="text-lg font-semibold mb-4">Your Activity</h2>
            <p className="text-gray-500">You can start loading user-specific database content here.</p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold mb-4">Account Details</h2>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex justify-between">
                <span>Status:</span> 
                <span className="text-green-600 font-medium">Active Session</span>
              </li>
              <li className="flex justify-between">
                <span>Provider:</span> 
                {/* A quick hack to guess the provider based on the image URL */}
                <span className="font-medium capitalize">
                  {image?.includes("github") ? "GitHub" : image?.includes("google") ? "Google" : "Credentials"}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
      <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center bg-white p-6 rounded-xl shadow-sm mb-8">
          <div className="flex items-center gap-4">
             {image ? (
              <Image src={image} alt="Profile" width={64} height={64} className="rounded-full" />
            ) : (
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-xl">
                {name?.charAt(0) || "U"}
              </div>
            )}
            <div>
              <h1 className="text-2xl font-bold">Welcome back, {name}!</h1>
              <p className="text-gray-500">{email}</p>
            </div>
          </div>
          <Link href="/api/auth/signout" className="px-4 py-2 bg-red-50 text-red-600 rounded-lg">
            Sign Out
          </Link>
        </header>
      </div>
    </div>
  );
}