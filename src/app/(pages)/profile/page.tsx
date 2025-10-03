"use client";

import Image from "next/image";
import { useSession, signOut } from "next-auth/react";

export default function ProfilePage() {
  const { data: session } = useSession();

  const userName = session?.user?.name || "Guest User";
  const userEmail = session?.user?.email || "No email provided";
  

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 flex justify-center items-center p-6">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          My Profile
        </h1>

        <div className="flex flex-col items-center">
          <div className="relative w-32 h-32">
            <Image
              src=""
              alt={userName}
              fill
              className="rounded-full object-cover shadow-lg border-4 border-white"
            />
          </div>

          <h2 className="text-2xl font-semibold mt-4">{userName}</h2>
          <p className="text-gray-600">{userEmail}</p>
        </div>

        <div className="mt-8 space-y-4">
          <button className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold shadow hover:opacity-90 transition cursor-pointer">
            Edit Profile
          </button>

          <button className="w-full py-3 px-4 rounded-xl bg-gray-100 font-semibold text-gray-700 shadow hover:bg-gray-200 transition cursor-pointer">
            Change Password
          </button>

          <button
            onClick={() => signOut()}
            className="w-full py-3 px-4 rounded-xl bg-red-500 text-white font-semibold shadow hover:bg-red-600 transition cursor-pointer"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

