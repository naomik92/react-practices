import { useState } from "react";

export default function TaskForm() {
  const [taskName, setTaskName] = useState("");
  const handleChange = (event) => {
    setTaskName(event.target.value);
  };
  const displayTaskName = (taskName, event) => {
    console.log(taskName);
    event.preventDefault();
  };
  return (
    <form onSubmit={(event) => displayTaskName(taskName, event)}>
      <input
        placeholder="新しいタスク"
        value={taskName}
        onChange={handleChange}
      />
      <button>追加</button>
    </form>
  );
}
