import { Layers, LogOut, Plus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ onNewTask }) => {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-gray-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#0F766E] flex items-center justify-center text-white">
            <Layers className="w-4 h-4" />
          </div>
          <span className="font-bold text-lg text-gray-900 tracking-tight">TaskFlow</span>
          <span className="hidden sm:inline-block text-xs px-2 py-0.5 rounded-md bg-gray-100 text-gray-600 font-medium ml-1">
            Workspace
          </span>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <button
            onClick={onNewTask}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-medium transition cursor-pointer shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>New Task</span>
          </button>

          <div className="h-6 w-px bg-gray-200 hidden sm:block" />

          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-teal-50 border border-teal-200 text-[#0F766E] font-semibold text-xs flex items-center justify-center uppercase">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-medium text-gray-900 leading-none">{user?.name}</p>
              <span className="text-[11px] font-medium capitalize text-[#0F766E]">
                {user?.role}
              </span>
            </div>
          </div>

          <button
            onClick={logout}
            title="Sign out"
            className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
