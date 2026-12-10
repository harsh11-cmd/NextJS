
import { Suspense } from "react";

export default function ServerCompo({ searchParams }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 flex items-center justify-center p-6">

      <Suspense
        fallback={
          <div className="bg-white p-8 rounded-2xl shadow-xl">
            <h1 className="text-xl font-semibold animate-pulse">
              Fetching gender prediction...
            </h1>
          </div>
        }
      >
        <GenderResult searchParams={searchParams} />
      </Suspense>

    </div>
  );
}

async function GenderResult({ searchParams }) {
  const params = await searchParams;
  const username = params.name || "";

  const res = await fetch(
    `https://api.genderize.io/?name=${encodeURIComponent(username)}`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch gender data");
  }

  const data = await res.json();

  return (
    <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden">

      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-8 text-center text-white">
        <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white text-indigo-600 flex items-center justify-center text-4xl font-bold">
          {data.name?.charAt(0).toUpperCase() || "?"}
        </div>

        <h1 className="text-3xl font-bold">
          {data.name || "Unknown"}
        </h1>

        <p className="text-indigo-100 mt-2">
          Gender Prediction Result
        </p>
      </div>

      <div className="p-8 space-y-5">

        <div className="flex justify-between border-b pb-3">
          <span className="text-gray-500">Name</span>
          <span className="font-semibold text-gray-800">
            {data.name || "N/A"}
          </span>
        </div>

        <div className="flex justify-between border-b pb-3">
          <span className="text-gray-500">Gender</span>
          <span className="font-semibold text-indigo-600 capitalize">
            {data.gender || "Unknown"}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">Probability</span>
          <span className="font-semibold text-green-600">
            {data.probability != null
              ? `${(data.probability * 100).toFixed(1)}%`
              : "N/A"}
          </span>
        </div>

      </div>

      <div className="bg-gray-50 text-center py-4 text-sm text-gray-400">
        Powered by Genderize API
      </div>

    </div>
  );
}
    