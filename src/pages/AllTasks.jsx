
import { useState } from 'react';
import { Search } from 'lucide-react';
import TaskList from '../components/TaskList';
import { TASK_CATEGORIES } from '../data/sampleTasks';
import { getTasks } from '../services/taskStorage';

function AllTasks() {
  const [tasks, setTasks] = useState(() => getTasks());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const handleTaskChange = () => {
    setTasks(getTasks());
  };

  // Search and category filtering are left for Person 2.
  const displayedTasks = tasks;

  return (
    <div className="page-container">
      <h1>All Tasks</h1>
      <p className="page-subtitle">
        Browse all assignments, exams, projects, and personal tasks.
      </p>

      <div className="filters-bar">
        <div className="filter-control">
          <label htmlFor="task-search">
            <Search size={14} /> Search
          </label>
          <input
            id="task-search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title or description"
          />
        </div>

        <div className="filter-control">
          <label htmlFor="category-filter">Category</label>
          <select
            id="category-filter"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            {TASK_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      <TaskList
        tasks={displayedTasks}
        onTaskChange={handleTaskChange}
      />
    </div>
  );
}

export default AllTasks;
