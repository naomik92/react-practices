import { useState } from "react";
import TaskList from "./components/TaskList.jsx";
import TaskForm from "./components/TaskForm.jsx";

const initTasks = [
  { id: 1, name: "心を整える", completed: true },
  { id: 2, name: "技を整える", completed: false },
  { id: 3, name: "体を整える", completed: true },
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
  return (
    <div>
      <h1>Tasks</h1>
      <TaskForm />
      <TaskList
        tasks={tasks}
        onClick={handleTaskToggle}
        onDelete={handleTaskDelete}
      />
    </div>
  );
}

export default App;
