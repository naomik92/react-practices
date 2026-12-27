export default function TaskList({ tasks, onClick, onDelete }) {
  return (
    <ul>
      {tasks.map(({ id, name, completed }) => (
        <li key={id}>
          <input
            type="checkbox"
            checked={completed}
            onChange={() => onClick(id)}
          />
          {name}
          <button onClick={() => onDelete(id)}>削除</button>
        </li>
      ))}
    </ul>
  );
}
