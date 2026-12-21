
import { useState } from 'react';
import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';
import TaskList from '../components/TaskList';
import { getTasks } from '../services/taskStorage';

function Dashboard() {
  const [tasks, setTasks] = useState(() => getTasks());

  // Calculate statistics dynamically
  const totalTasksCount = tasks.length;

  const completedTasksCount = tasks.filter(
    task => task.status === 'completed'
  ).length;

  const pendingTasksCount = tasks.filter(
    task => task.status === 'pending'
  ).length;

  const completionPercentage = totalTasksCount === 0
    ? 0
    : Math.round((completedTasksCount / totalTasksCount) * 100);

  // Refresh dashboard after task changes
  const handleTaskChange = () => {
    setTasks(getTasks());
  };

  // Show five recent tasks
  const recentTasks = tasks.slice(0, 5);

  return (
    <div className="page-container">
      <h1>Dashboard</h1>

      <p className="page-subtitle">
        Track your academic productivity and monitor your task progress.
      </p>

      {/* Productivity Statistics */}
      <div className="stats-grid">
        <StatCard
          label="Total Tasks"
          value={totalTasksCount}
          helperText="All your tasks"
        />

        <StatCard
          label="Pending Tasks"
          value={pendingTasksCount}
          helperText="Tasks remaining"
        />

        <StatCard
          label="Completed Tasks"
          value={completedTasksCount}
          helperText="Tasks finished"
        />

        <StatCard
          label="Completion Rate"
          value={`${completionPercentage}%`}
          helperText="Overall productivity"
        />
      </div>

      {/* Productivity Progress */}
      <div className="quick-nav">
        <h2>Overall Productivity</h2>

        <p>
          You have completed {completedTasksCount} out of {totalTasksCount} tasks.
        </p>

        <div
          style={{
            width: '100%',
            height: '14px',
            backgroundColor: '#e5e7eb',
            borderRadius: '20px',
            overflow: 'hidden',
            marginTop: '12px'
          }}
        >
          <div
            role="progressbar"
            aria-label="Task completion percentage"
            aria-valuenow={completionPercentage}
            aria-valuemin={0}
            aria-valuemax={100}
            style={{
              width: `${completionPercentage}%`,
              height: '100%',
              backgroundColor: '#16a34a',
              borderRadius: '20px',
              transition: 'width 0.3s ease'
            }}
          />
        </div>

        <p style={{ marginTop: '10px', fontWeight: 'bold' }}>
          {completionPercentage}% Completed
        </p>
      </div>

      {/* Quick Navigation */}
      <div className="quick-nav">
        <h2>Quick Navigation</h2>

        <div className="quick-nav-links">
          <Link to="/tasks" className="btn-basic">
            View All Tasks
          </Link>

          <Link to="/add-task" className="btn-basic">
            Add New Task
          </Link>

          <Link to="/completed" className="btn-basic">
            View Completed Tasks
          </Link>
        </div>
      </div>

      {/* Recent Tasks */}
      <TaskList
        tasks={recentTasks}
        title="Recent Tasks"
        onTaskChange={handleTaskChange}
      />
    </div>
  );
}

export default Dashboard;
