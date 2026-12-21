import { useState } from 'react';
import { ArrowUpDown, Search } from 'lucide-react';
import TaskList from '../components/TaskList';
import { TASK_CATEGORIES } from '../data/sampleTasks';
import { getTasks } from '../services/taskStorage';

const PRIORITY_WEIGHT = {
  High: 3,
  Medium: 2,
  Low: 1,
};

function AllTasks() {
  const [tasks, setTasks] = useState(() => getTasks());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [prioritySort, setPrioritySort] = useState('default');

  const handlePriorityChange = (taskId, newPriority) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, priority: newPriority } : t))
    );
  };

  // TODO: Implement search filtering by task title/description using searchQuery
  // TODO: Implement category filtering using selectedCategory
  // TODO: Add proper empty state UI when search/filter returns no matching tasks
  const displayedTasks = [...tasks].sort((a, b) => {
    if (prioritySort === 'high-to-low') {
      return (PRIORITY_WEIGHT[b.priority] || 2) - (PRIORITY_WEIGHT[a.priority] || 2);
    }
    if (prioritySort === 'low-to-high') {
      return (PRIORITY_WEIGHT[a.priority] || 2) - (PRIORITY_WEIGHT[b.priority] || 2);
    }
    return 0;
  });

  return (
    <div className="page-container">
      <h1>All Tasks</h1>
      <p className="page-subtitle">Browse all assignments, exams, projects, and personal tasks.</p>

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
            placeholder="Search by title or description (TODO)"
          />
        </div>

        <div className="filter-control">
          <label htmlFor="category-filter">Category</label>
          <select
            id="category-filter"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="All">All Categories (TODO)</option>
            {TASK_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-control">
          <label htmlFor="priority-sort">
            <ArrowUpDown size={14} /> Sort by Priority
          </label>
          <select
            id="priority-sort"
            value={prioritySort}
            onChange={(e) => setPrioritySort(e.target.value)}
          >
            <option value="default">Default Order</option>
            <option value="high-to-low">Priority: High to Low</option>
            <option value="low-to-high">Priority: Low to High</option>
          </select>
        </div>
      </div>

      <TaskList tasks={displayedTasks} onPriorityChange={handlePriorityChange} />
    </div>
  );
}

export default AllTasks;
