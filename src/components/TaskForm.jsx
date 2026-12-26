import { useState } from "react";

export default function TaskForm({ onAdd }) {
  const [taskName, setTaskName] = useState("");
  const handleChange = (event) => {
    setTaskName(event.target.value);
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    onAdd(taskName);
    setTaskName("");
  };
  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="新しいタスク"
        value={taskName}
        onChange={handleChange}
      />
      <button>追加</button>
    </form>
  );
}
