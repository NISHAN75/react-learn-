import { useState } from 'react';
import './app.css';
import { initialTasks } from './assets/data/tasks';
import AddTask from './assets/module/State/components/addTask';
import TaskList from './assets/module/State/components/TaskList';

export default function Form() {
  const[tasks, setTasks] = useState(initialTasks);
  const getNextId = (data) =>{
    const maxId = data.reduce((prev,current) => prev.id . current.id ? prev.id : current.id);
    return maxId + 1;
  }

  // handlers
  const handleAddTask = (text) => {

    setTasks([
      ...tasks,
      {
        id:getNextId(tasks),
        text:text,
        done:false
      }
    ]); 
  };
  const handleChangeTask = (task)=> {
    const nextTasks = tasks.map((t) => {
      if(t.id === task.id){
        return task;
      } else{
        return t;
      }
    });

    setTasks(nextTasks);
  }

  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter((t) => t.id !== taskId));
  };

  return (
    <div className="app py-5">
      <h1 className="text-2xl font-bold text-center text-gray-800 mb-4">Prague itinerary</h1>
      <AddTask onAdd = {handleAddTask} />
      <TaskList tasks={tasks} onChangeTask={handleChangeTask} onDeleteTask = {handleDeleteTask} />
    </div>
  );
}
