import { Calendar, Pencil, Trash2, User as UserIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const priorityStyles = {
  High: {
    badge: 'bg-red-50 text-red-700 border-red-200',
    dot: 'bg-red-600',
  },
  Medium: {
    badge: 'bg-amber-50 text-amber-700 border-amber-200',
    dot: 'bg-amber-500',
  },
  Low: {
    badge: 'bg-blue-50 text-blue-700 border-blue-200',
    dot: 'bg-blue-600',
  },
};

const TaskCard = ({ task, onStatusChange, onEdit, onDelete }) => {
  const { user } = useAuth();
  const style = priorityStyles[task.priority] || priorityStyles.Medium;

  const canDelete =
    user?.role === 'admin' || task.createdBy?._id === user?._id;

  const formattedDate = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
      })
    : null;

  return (
    <div className="group bg-white border border-gray-200/90 hover:border-gray-300 rounded-xl p-4 transition-all duration-150 hover:shadow-sm space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${style.badge}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
          {task.priority}
        </span>

        <div className="flex items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(task)}
            title="Edit task"
            className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-md transition cursor-pointer"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
          {canDelete && (
            <button
              onClick={() => onDelete(task._id)}
              title="Delete task"
              className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-gray-900 text-sm leading-snug">
          {task.title}
        </h3>
        {task.description && (
          <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed">
            {task.description}
          </p>
        )}
      </div>

      <div className="pt-2.5 border-t border-gray-100 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 text-xs text-gray-500">
          {task.assignedTo && (
            <span className="inline-flex items-center gap-1" title={`Assigned to ${task.assignedTo.name}`}>
              <UserIcon className="w-3.5 h-3.5 text-gray-400" />
              <span className="truncate max-w-[90px]">{task.assignedTo.name.split(' ')[0]}</span>
            </span>
          )}
          {formattedDate && (
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-gray-400" />
              <span>{formattedDate}</span>
            </span>
          )}
        </div>

        <select
          value={task.status}
          onChange={(e) => onStatusChange(task._id, e.target.value)}
          aria-label="Change task status"
          className="text-xs font-medium text-gray-700 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-md px-2 py-1 focus:outline-none focus:border-[#0F766E] cursor-pointer"
        >
          <option value="To-Do">To-Do</option>
          <option value="In-Progress">In-Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>
    </div>
  );
};

export default TaskCard;
