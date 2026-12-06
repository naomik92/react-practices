export default function TaskList({ tasks, onClick }) {
  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id}>
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onClick(task.id)}
          />
          {task.name}
        </li>
      ))}
    </ul>
  );
}
