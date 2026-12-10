import { useState } from "react";

export default function TaskForm({ onAdd }) {
  const [taskName, setTaskName] = useState("");
  const handleChange = (event) => {
    setTaskName(event.target.value);
  };
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onAdd(taskName);
        setTaskName("");
      }}
    >
      <input
        placeholder="新しいタスク"
        value={taskName}
        onChange={handleChange}
      />
      <button>追加</button>
    </form>
  );
}
