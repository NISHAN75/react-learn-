import Task from "./Task";

export default function TaskList({ tasks,onChangeTask , onDeleteTask }) {
  return (
    <ul className="max-w-md mx-auto my-8 space-y-3 p-4 bg-white rounded-xl shadow-md border border-gray-100">
      {tasks.map((task) => (
        <Task key={task.id} task={task} onChangeTask={onChangeTask} onDeleteTask={onDeleteTask} />
      ))}
    </ul>
  );
}