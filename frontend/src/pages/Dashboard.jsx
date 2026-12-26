import { useState, useEffect, useCallback } from 'react';
import { Search, Filter, Plus, CheckCircle2, Clock, CircleDashed } from 'lucide-react';
import API from '../api/axios';
import Navbar from '../components/Navbar';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';

const COLUMNS = [
  {
    id: 'To-Do',
    title: 'To-Do',
    icon: CircleDashed,
    dotColor: 'bg-slate-400',
    badgeBg: 'bg-slate-100 text-slate-700',
  },
  {
    id: 'In-Progress',
    title: 'In Progress',
    icon: Clock,
    dotColor: 'bg-amber-500',
    badgeBg: 'bg-amber-50 text-amber-700',
  },
  {
    id: 'Completed',
    title: 'Completed',
    icon: CheckCircle2,
    dotColor: 'bg-emerald-500',
    badgeBg: 'bg-emerald-50 text-emerald-700',
  },
];

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const params = {};
      if (search.trim()) params.search = search.trim();
      if (priorityFilter !== 'All') params.priority = priorityFilter;

      const { data } = await API.get('/tasks', { params });
      setTasks(data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setLoading(false);
    }
  }, [search, priorityFilter]);

  const fetchUsers = async () => {
    try {
      const { data } = await API.get('/auth/users');
      setUsers(data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchTasks();
    }, 250); 
    return () => clearTimeout(timer);
  }, [fetchTasks]);

  const handleSaveTask = async (payload) => {
    try {
      if (editingTask) {
        const { data } = await API.put(`/tasks/${editingTask._id}`, payload);
        setTasks((prev) => prev.map((t) => (t._id === data._id ? data : t)));
      } else {
        const { data } = await API.post('/tasks', payload);
        setTasks((prev) => [data, ...prev]);
      }
      setIsModalOpen(false);
      setEditingTask(null);
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to save task');
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      const { data } = await API.put(`/tasks/${taskId}`, { status: newStatus });
      setTasks((prev) => prev.map((t) => (t._id === data._id ? data : t)));
    } catch (error) {
      console.error('Failed to update status:', error);
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      await API.delete(`/tasks/${taskId}`);
      setTasks((prev) => prev.filter((t) => t._id !== taskId));
    } catch (error) {
      alert(error.response?.data?.message || 'Not authorized to delete');
    }
  };

  const openCreateModal = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col">
      <Navbar onNewTask={openCreateModal} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Team Sprint Board</h1>
            <p className="text-sm text-gray-500 mt-0.5">
              Track progress, prioritize bottlenecks, and ship tasks on schedule.
            </p>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <div className="px-3.5 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-medium text-gray-600">
              Total: <span className="font-bold text-gray-900">{tasks.length}</span>
            </div>
            <div className="px-3.5 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-medium text-amber-700">
              Active:{' '}
              <span className="font-bold">
                {tasks.filter((t) => t.status === 'In-Progress').length}
              </span>
            </div>
            <div className="px-3.5 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-medium text-emerald-700">
              Done:{' '}
              <span className="font-bold">
                {tasks.filter((t) => t.status === 'Completed').length}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200/90 rounded-xl p-3.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tasks by title..."
              className="w-full pl-9 pr-4 py-2 bg-[#FAF9F6] border border-gray-200 rounded-lg text-sm focus:outline-none focus:bg-white focus:border-[#0F766E] transition"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto">
            <Filter className="w-4 h-4 text-gray-400 mr-1 shrink-0" />
            {['All', 'High', 'Medium', 'Low'].map((level) => (
              <button
                key={level}
                onClick={() => setPriorityFilter(level)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer shrink-0 ${
                  priorityFilter === level
                    ? 'bg-[#0F766E] text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200/70'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-80 bg-white/60 border border-gray-200 rounded-2xl animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {COLUMNS.map((col) => {
              const columnTasks = tasks.filter((t) => t.status === col.id);
              return (
                <div
                  key={col.id}
                  className="bg-[#F3F2EE]/80 border border-gray-200/80 rounded-2xl p-4 space-y-3.5"
                >
                  <div className="flex items-center justify-between px-1">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${col.dotColor}`} />
                      <h2 className="font-semibold text-sm text-gray-800">{col.title}</h2>
                      <span
                        className={`text-xs font-semibold px-2 py-0.5 rounded-full ${col.badgeBg}`}
                      >
                        {columnTasks.length}
                      </span>
                    </div>

                    <button
                      onClick={openCreateModal}
                      title="Add task"
                      className="p-1 text-gray-500 hover:text-gray-800 hover:bg-white rounded-md transition cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-3 min-h-[140px]">
                    {columnTasks.length === 0 ? (
                      <div className="border border-dashed border-gray-300 rounded-xl p-6 text-center text-xs text-gray-400">
                        No tasks in {col.title}
                      </div>
                    ) : (
                      columnTasks.map((task) => (
                        <TaskCard
                          key={task._id}
                          task={task}
                          onStatusChange={handleStatusChange}
                          onEdit={openEditModal}
                          onDelete={handleDeleteTask}
                        />
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingTask(null);
        }}
        onSave={handleSaveTask}
        initialData={editingTask}
        users={users}
      />
    </div>
  );
};

export default Dashboard;
