
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Calendar, Edit, Tag, Trash2 } from 'lucide-react';
import TaskForm from '../components/TaskForm';
import {
  getTaskById,
  updateTask,
  deleteTask,
  toggleTaskStatus,
} from '../services/taskStorage';

function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState(() => getTaskById(id));
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    setTask(getTaskById(id));
    setIsEditing(false);
  }, [id]);

  if (!task) {
    return (
      <div className="page-container">
        <h1>Task Not Found</h1>
        <p>This task may have been deleted or does not exist.</p>
        <Link to="/tasks">Back to All Tasks</Link>
      </div>
    );
  }

  const handleToggleStatus = () => {
    const updatedTask = toggleTaskStatus(id);

    if (updatedTask) {
      setTask(updatedTask);
    }
  };

  const handleDelete = () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${task.title}"?`
    );

    if (!confirmed) return;

    const deleted = deleteTask(id);

    if (deleted) {
      navigate('/tasks');
    } else {
      alert('Unable to delete this task. Please try again.');
    }
  };

  const handleUpdate = (taskData) => {
    const updatedTask = updateTask(id, taskData);

    if (!updatedTask) return false;

    setTask(updatedTask);
    setIsEditing(false);
    return true;
  };

  return (
    <div className="page-container">
      <div className="task-details-header">
        <div>
          <h1>{task.title}</h1>
          <p className="page-subtitle">Task Details</p>
        </div>

        <div className="task-actions">
          <button
            type="button"
            className="btn-primary"
            onClick={handleToggleStatus}
          >
            Mark as {task.status === 'completed' ? 'Pending' : 'Completed'}
          </button>

          <button
            type="button"
            className="btn-secondary"
            onClick={() => setIsEditing(!isEditing)}
          >
            <Edit size={16} />
            {isEditing ? 'Cancel Edit' : 'Edit Task'}
          </button>

          <button
            type="button"
            className="btn-danger"
            onClick={handleDelete}
          >
            <Trash2 size={16} />
            Delete Task
          </button>
        </div>
      </div>

      {isEditing ? (
        <div className="edit-section">
          <h2>Edit Task</h2>
          <TaskForm
            initialValues={task}
            submitLabel="Update Task"
            onSubmit={handleUpdate}
          />
        </div>
      ) : (
        <div className="task-details-card">
          <div className="task-detail-row">
            <strong>Description</strong>
            <p>{task.description || 'No description provided.'}</p>
          </div>

          <div className="task-detail-row">
            <Calendar size={18} />
            <strong>Due Date:</strong>
            <span>{task.dueDate || 'Not specified'}</span>
          </div>

          <div className="task-detail-row">
            <Tag size={18} />
            <strong>Category:</strong>
            <span>{task.category}</span>
          </div>

          <div className="task-detail-row">
            <strong>Status:</strong>
            <span className={`status-badge ${task.status}`}>
              {task.status}
            </span>
          </div>

          <div className="task-detail-row">
            <strong>Notes</strong>
            <p>{task.notes || 'No additional notes.'}</p>
          </div>
        </div>
      )}

      <div className="back-link-row">
        <Link to="/tasks">Back to All Tasks</Link>
      </div>
    </div>
  );
}

export default TaskDetails;
