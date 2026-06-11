import { useState } from "react";

export default function Counter() {
  const [score, setScore] = useState(0);


  return (
    <div className="flex flex-col items-center justify-center min-h-[300px] max-w-sm mx-auto my-10 p-6 bg-white rounded-2xl shadow-lg border border-gray-100 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">

      <span className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">
        Current Score
      </span>

      <h1 className="text-6xl font-extrabold text-indigo-600 mb-6 tabular-nums">
        {score}
      </h1>

      <button
        onClick={() => setScore(score + 1)}
        className="px-6 py-2.5 bg-indigo-600 text-white font-medium rounded-xl shadow-md shadow-indigo-200 hover:bg-indigo-700 active:scale-95 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 cursor-pointer"
      >
        Add One
      </button>

    </div>
  );
}