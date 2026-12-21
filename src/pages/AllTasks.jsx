import { useState } from 'react';
import { Search } from 'lucide-react';
import TaskList from '../components/TaskList';
import { TASK_CATEGORIES } from '../data/sampleTasks';
import { getTasks } from '../services/taskStorage';

function AllTasks() {
  const tasks = getTasks();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Search by task title or description
  const filteredTasks = tasks.filter((task) => {
    const query = searchQuery.trim().toLowerCase();

    const matchesSearch =
      (task.title || '').toLowerCase().includes(query) ||
      (task.description || '').toLowerCase().includes(query);

    const matchesCategory =
      selectedCategory === 'All' ||
      task.category === selectedCategory;

    // Both conditions must be satisfied
    return matchesSearch && matchesCategory;
  });

  // Clear both filters
  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
  };

  const hasActiveFilters =
    searchQuery.trim() !== '' || selectedCategory !== 'All';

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
            placeholder="Search by title or description..."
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

        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="clear-filters-button"
          >
            Clear Filters
          </button>
        )}
      </div>

      <p className="page-subtitle" aria-live="polite">
        Showing {filteredTasks.length} of {tasks.length} tasks
      </p>

      {filteredTasks.length > 0 ? (
        <TaskList tasks={filteredTasks} />
      ) : (
        <div className="empty-state" role="status">
          <Search size={32} />
          <h3>No tasks found</h3>
          <p>
            {hasActiveFilters
              ? 'Try changing your search or category filter.'
              : 'You have no tasks yet.'}
          </p>

          {hasActiveFilters && (
            <button type="button" onClick={clearFilters}>
              Clear Filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default AllTasks;