"use client";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Learn-Lynk Assessment
      </h1>
      <p className="text-gray-600 mb-8">Click below to view today’s tasks.</p>
      <Link
        href="/dashboard/today"
        className="px-5 py-2 bg-blue-600 cursor-pointer text-white rounded hover:bg-blue-700 transition"
      >
        Go to Dashboard
      </Link>
    </main>
  );
}
