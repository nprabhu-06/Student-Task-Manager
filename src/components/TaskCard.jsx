import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Calendar, CheckCircle2, Clock, Tag, Trash2 } from 'lucide-react';
import { TASK_PRIORITIES } from '../data/sampleTasks';

const PRIORITY_STYLES = {
  High: { backgroundColor: '#fee2e2', color: '#991b1b', border: '1px solid #fca5a5' },
  Medium: { backgroundColor: '#fef3c7', color: '#92400e', border: '1px solid #fcd34d' },
  Low: { backgroundColor: '#dcfce7', color: '#166534', border: '1px solid #86efac' },
};

function TaskCard({ task, onPriorityChange }) {
  const [priority, setPriority] = useState(task.priority || 'Medium');
  const isCompleted = task.status === 'completed' || task.completed === true;

  const handleToggleStatus = () => {
    // TODO: Implement task completion status update and persist to LocalStorage
    alert(`TODO: Mark "${task.title}" as ${isCompleted ? 'pending' : 'completed'}.`);
  };

  const handleDelete = () => {
    // TODO: Implement task deletion with confirmation and LocalStorage update
    alert(`TODO: Delete task "${task.title}" (${task.id}).`);
  };

  const handlePriorityChange = (e) => {
    const newPriority = e.target.value;
    setPriority(newPriority);
    task.priority = newPriority;
    if (onPriorityChange) {
      onPriorityChange(task.id, newPriority);
    }
  };

  const badgeStyle = PRIORITY_STYLES[priority] || PRIORITY_STYLES.Medium;

  return (
    <div className="task-card">
      <div className="task-card-header">
        <h3 className="task-title">
          <Link to={`/tasks/${task.id}`}>{task.title}</Link>
        </h3>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span
            className={`priority-badge priority-${priority.toLowerCase()}`}
            style={{
              ...badgeStyle,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              padding: '2px 8px',
              borderRadius: '999px',
              fontSize: '0.75rem',
              fontWeight: 600,
            }}
          >
            <AlertCircle size={12} />
            {priority}
          </span>
          <span className={`status-badge ${isCompleted ? 'status-completed' : 'status-pending'}`}>
            {isCompleted ? <CheckCircle2 size={14} /> : <Clock size={14} />}
            {task.status}
          </span>
        </div>
      </div>

      <p className="task-description">{task.description}</p>

      <div className="task-meta">
        <span>
          <Tag size={14} /> {task.category}
        </span>
        <span>
          <Calendar size={14} /> Due: {task.dueDate}
        </span>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
          <span>Priority:</span>
          <select
            aria-label={`Change priority for ${task.title}`}
            value={priority}
            onChange={handlePriorityChange}
            style={{ padding: '2px 6px', borderRadius: '4px', fontSize: '0.8rem' }}
          >
            {TASK_PRIORITIES.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="task-actions">
        <Link to={`/tasks/${task.id}`} className="btn-link">
          View Details
        </Link>
        <button type="button" onClick={handleToggleStatus} className="btn-basic">
          {isCompleted ? 'Mark Pending' : 'Mark Completed'}
        </button>
        <button type="button" onClick={handleDelete} className="btn-basic btn-danger">
          <Trash2 size={14} /> Delete
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
