import { useState } from 'react';

export default function Task({ task, onChangeTask, onDeleteTask }) {
  const [isEditing, setIsEditing] = useState(false);
  let taskContent;

  if (isEditing) {
    taskContent = (
      <div className="flex items-center gap-2 flex-1">
        <input
          className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
          value={task.text}
        />
        <button 
          className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 text-sm font-medium rounded transition duration-200"
          onClick={() => setIsEditing(false)}
        >
          Save
        </button>
      </div>
    );
  } else {
    taskContent = (
      <div className="flex items-center justify-between flex-1 gap-2">
        <span className={`text-gray-800 dark:text-gray-200 text-sm ${task.done ? 'line-through text-gray-400 dark:text-gray-500' : ''}`}>
          {task.text}
        </span>
        <button 
          className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 text-sm font-medium rounded transition duration-200"
          onClick={() => setIsEditing(true)}
        >
          Edit
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 p-3 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-lg shadow-sm mb-2 max-w-md mx-auto">
      <input
        type="checkbox"
        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
        checked={task}
        onChange={(e) => {
          onChangeTask({
            ...task,
            done: e.target.checked,
          });
        }}
      />
      
      {taskContent}
      
      <button 
        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 text-sm font-medium rounded transition duration-200"
        onClick={() => onDeleteTask(task.id)}
      >
        Delete
      </button>
    </div>
  );
}