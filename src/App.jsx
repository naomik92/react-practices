import { useState } from "react";
import TaskList from "./components/TaskList.jsx";

const initTasks = [
  { id: 1, name: "心を整える", completed: true },
  { id: 2, name: "技を整える", completed: false },
  { id: 3, name: "体を整える", completed: true },
];

function App() {
  const [tasks, setTasks] = useState(initTasks);
  const handleTaskToggle = (id) => {
    setTasks(initTasks);
    console.log(id);
  };
  return (
    <div>
      <h1>Tasks</h1>
      <TaskList tasks={tasks} onClick={handleTaskToggle} />
    </div>
  );
}

export default App;
