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
      {/* ... (Your existing dashboard UI goes here) ... */}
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