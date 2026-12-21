
import { useNavigate, Link } from 'react-router-dom';
import TaskForm from '../components/TaskForm';
import { createTask } from '../services/taskStorage';

function AddTask() {
  const navigate = useNavigate();

  const handleCreateTask = (taskData) => {
    const newTask = createTask(taskData);

    if (!newTask) return false;

    navigate('/tasks');
    return true;
  };

  return (
    <div className="page-container">
      <h1>Add Task</h1>

      <p className="page-subtitle">
        Fill out the form below to create a new task.
      </p>

      <TaskForm
        submitLabel="Create Task"
        onSubmit={handleCreateTask}
      />

      <div className="back-link-row">
        <Link to="/tasks">Back to All Tasks</Link>
      </div>
    </div>
  );
}

export default AddTask;
