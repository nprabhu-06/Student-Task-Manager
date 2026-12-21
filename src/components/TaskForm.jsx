import { useState } from 'react';
import { TASK_CATEGORIES, TASK_PRIORITIES } from '../data/sampleTasks';

function TaskForm({ initialValues, submitLabel = 'Save Task' }) {
  const [title, setTitle] = useState(initialValues?.title || '');
  const [description, setDescription] = useState(initialValues?.description || '');
  const [dueDate, setDueDate] = useState(initialValues?.dueDate || '');
  const [category, setCategory] = useState(initialValues?.category || TASK_CATEGORIES[0]);
  const [priority, setPriority] = useState(initialValues?.priority || 'Medium');
  const [notes, setNotes] = useState(initialValues?.notes || '');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    // TODO: Add form validation (required title, valid due date, max lengths, inline error messages)
    // TODO: Call createTask() or updateTask() from src/services/taskStorage.js to persist changes
    // TODO: Redirect to /tasks or task details page after successful save
    console.log('Form submitted (not persisted yet):', {
      title,
      description,
      dueDate,
      category,
      priority,
      notes,
    });

    setFeedback('TODO: Task creation/editing is not wired to LocalStorage yet.');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="task-title">Task Title</label>
        <input
          id="task-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g., Algorithms Assignment 3"
        />
      </div>

      <div className="form-group">
        <label htmlFor="task-description">Description</label>
        <textarea
          id="task-description"
          rows="3"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe what needs to be done..."
        />
      </div>

      <div className="form-group">
        <label htmlFor="task-due-date">Due Date</label>
        <input
          id="task-due-date"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="task-category">Category</label>
        <select
          id="task-category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {TASK_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="task-priority">Priority</label>
        <select
          id="task-priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          {TASK_PRIORITIES.map((level) => (
            <option key={level} value={level}>
              {level}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="task-notes">Optional Notes</label>
        <textarea
          id="task-notes"
          rows="3"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Links, textbook chapters, reminders..."
        />
      </div>

      <button type="submit" className="btn-primary">
        {submitLabel}
      </button>

      {feedback && <p className="feedback-notice">{feedback}</p>}
    </form>
  );
}

export default TaskForm;
