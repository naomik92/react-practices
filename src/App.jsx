import TaskList from "./components/TaskList.jsx";

const tasks = [
  { id: 1, name: "心を整える" },
  { id: 2, name: "技を整える" },
  { id: 3, name: "体を整える" },
];

function App() {
  return (
    <div>
      <h1>Tasks</h1>
      <TaskList tasks={tasks} />
    </div>
  );
}

export default App;
