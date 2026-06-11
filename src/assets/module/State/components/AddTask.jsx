import { useState } from 'react';

export default function AddTask({ onAdd }) {
  const [text, setText] = useState("");

  const handleChangeText = (e) => {
    setText(e.target.value);
  };

  return (
    <div className="max-w-md mx-auto my-6 p-1 flex items-center gap-2 bg-white rounded-xl shadow-sm border border-gray-200 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100 transition-all">
      {/* Input Field */}
      <input
        type="text"
        placeholder="Add a new task..."
        value={text}
        onChange={handleChangeText}
        className="flex-1 px-4 py-3 bg-transparent text-gray-700 placeholder-gray-400 focus:outline-none font-medium"
      />
      
      {/* Add Button */}
      <button
       onClick={() => {
        setText("");
        onAdd(text);
       }}
        className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-sm transition-colors duration-200 mr-1"
      >
        Add
      </button>
    </div>
  );
}