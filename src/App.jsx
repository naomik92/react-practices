import { useState } from "react";
import TaskList from "./components/TaskList.jsx";
import TaskForm from "./components/TaskForm.jsx";

const initTasks = [
  { id: crypto.randomUUID(), name: "心を整える", completed: true },
  { id: crypto.randomUUID(), name: "技を整える", completed: false },
  { id: crypto.randomUUID(), name: "体を整える", completed: true },
];

function App() {
  const [tasks, setTasks] = useState(initTasks);
  const handleTaskToggle = (selectedId) => {
    setTasks(
      tasks.map((task) => {
        if (task.id === selectedId) {
          return { ...task, completed: !task.completed };
        } else {
          return task;
        }
      }),
    );
  };
  const handleTaskDelete = (selectedId) => {
    setTasks(tasks.filter((task) => task.id !== selectedId));
  };
  const handleTaskAdd = (taskName) => {
    const newTasks = [
      ...tasks,
      { id: crypto.randomUUID(), name: taskName, completed: false },
    ];
    setTasks(newTasks);
  };
  return (
    <div>
      <h1>Tasks</h1>
      <TaskForm onAdd={handleTaskAdd} />
      <TaskList
        tasks={tasks}
        onClick={handleTaskToggle}
        onDelete={handleTaskDelete}
      />
    </div>
  );
}

export default App;
