
import TaskCard from './TaskCard';

function TaskList({ tasks, title, onTaskChange }) {
  return (
    <section className="task-list-section">
      {title && <h2>{title}</h2>}

      {tasks.length === 0 ? (
        <p className="placeholder-text">No tasks found.</p>
      ) : (
        <div className="task-list">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onTaskChange={onTaskChange}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default TaskList;
