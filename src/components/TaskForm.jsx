
import { useState } from 'react';
import { TASK_CATEGORIES } from '../data/sampleTasks';

function TaskForm({
  initialValues,
  submitLabel = 'Save Task',
  onSubmit,
}) {
  const [title, setTitle] = useState(initialValues?.title || '');
  const [description, setDescription] = useState(initialValues?.description || '');
  const [dueDate, setDueDate] = useState(initialValues?.dueDate || '');
  const [category, setCategory] = useState(
    initialValues?.category || TASK_CATEGORIES[0]
  );
  const [notes, setNotes] = useState(initialValues?.notes || '');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!title.trim() || !description.trim() || !dueDate) {
      setFeedback('Please fill in the title, description, and due date.');
      return;
    }

    const taskData = {
      title: title.trim(),
      description: description.trim(),
      dueDate,
      category,
      notes: notes.trim(),
    };

    const success = onSubmit?.(taskData);

    if (success === false) {
      setFeedback('Unable to save task. Please try again.');
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="title">Task Title</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task title"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe your task"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="dueDate">Due Date</label>
        <input
          id="dueDate"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="category">Category</label>
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {TASK_CATEGORIES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="notes">Additional Notes</label>
        <textarea
          id="notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Optional notes"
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
