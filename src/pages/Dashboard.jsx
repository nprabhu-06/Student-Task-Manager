import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';
import TaskList from '../components/TaskList';
import { getTasks } from '../services/taskStorage';

function Dashboard() {
  const tasks = getTasks();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const totalTasksCount = tasks.length;
  const completedTasksCount = tasks.filter(
    (task) => task.status === 'completed' || task.completed === true
  ).length;
  const pendingTasksCount = totalTasksCount - completedTasksCount;

  const overdueTasksCount = tasks.filter((task) => {
    const isCompleted = task.status === 'completed' || task.completed === true;
    if (isCompleted || !task.dueDate) return false;
    const due = new Date(`${task.dueDate}T00:00:00`);
    return due < today;
  }).length;

  const completionPercentage =
    totalTasksCount > 0 ? Math.round((completedTasksCount / totalTasksCount) * 100) : 0;

  const highPriorityPending = tasks.filter(
    (t) => (t.priority || 'Medium') === 'High' && t.status !== 'completed' && !t.completed
  ).length;

  const recentTasks = tasks.slice(0, 5);

  return (
    <div className="page-container">
      <h1>Student Productivity Dashboard</h1>
      <p className="page-subtitle">
        Real-time overview of your tasks, deadlines, and completion progress.
      </p>

      {/* Visual Progress Bar */}
      <div
        className="progress-overview-card"
        style={{
          background: '#ffffff',
          border: '1px solid #e2e8f0',
          borderRadius: '12px',
          padding: '20px',
          marginBottom: '24px',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '10px',
          }}
        >
          <div>
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>Overall Task Completion</h2>
            <p style={{ margin: '4px 0 0', fontSize: '0.875rem', color: '#64748b' }}>
              {completedTasksCount} of {totalTasksCount} tasks completed
              {highPriorityPending > 0 ? ` • ${highPriorityPending} High-Priority pending` : ''}
            </p>
          </div>
          <span style={{ fontSize: '1.5rem', fontWeight: 700, color: '#2563eb' }}>
            {completionPercentage}%
          </span>
        </div>

        <div
          role="progressbar"
          aria-valuenow={completionPercentage}
          aria-valuemin={0}
          aria-valuemax={100}
          style={{
            width: '100%',
            height: '14px',
            backgroundColor: '#e2e8f0',
            borderRadius: '999px',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${completionPercentage}%`,
              height: '100%',
              backgroundColor: completionPercentage === 100 ? '#16a34a' : '#2563eb',
              borderRadius: '999px',
              transition: 'width 0.3s ease',
            }}
          />
        </div>
      </div>

      {/* Stat Cards */}
      <div className="stats-grid">
        <StatCard
          label="Total Tasks"
          value={totalTasksCount}
          helperText="All tracked assignments & goals"
        />
        <StatCard
          label="Completed Tasks"
          value={completedTasksCount}
          helperText={`${completionPercentage}% completion rate`}
        />
        <StatCard
          label="Pending Tasks"
          value={pendingTasksCount}
          helperText="Remaining tasks to finish"
        />
        <StatCard
          label="Overdue Tasks"
          value={overdueTasksCount}
          helperText={overdueTasksCount > 0 ? 'Past due date — needs attention' : 'No overdue tasks!'}
        />
      </div>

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

      <TaskList tasks={recentTasks} title="Recent Tasks Preview" />
    </div>
  );
}

export default Dashboard;
