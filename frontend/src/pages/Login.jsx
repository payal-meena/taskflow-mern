import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Layers } from 'lucide-react';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await API.post('/auth/login', { email, password });
      login(data);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-[#FAF9F6]">
      <div className="hidden lg:flex lg:w-1/2 bg-[#0F766E] text-white p-12 flex-col justify-between relative overflow-hidden">
        <div className="flex items-center gap-2.5 text-xl font-bold tracking-tight">
          <div className="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center">
            <Layers className="w-5 h-5 text-white" />
          </div>
          <span>TaskFlow</span>
        </div>

        <div className="max-w-md space-y-6">
          <h1 className="text-4xl font-bold leading-tight">
            Organize work with clarity, not clutter.
          </h1>
          <p className="text-teal-100 text-base leading-relaxed">
            Track team priorities, manage sprints, and ship projects faster with a distraction-free workspace built for modern engineering teams.
          </p>

          <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl p-4 space-y-3 mt-6">
            <div className="flex items-center justify-between text-xs text-teal-100">
              <span>Active Sprint • Q1 Release</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-400/20 text-emerald-200 font-medium">On Track</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm">
              <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
              <span>REST API indexing & JWT authentication</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-teal-100">
              <div className="w-4 h-4 rounded-full border-2 border-amber-300 shrink-0" />
              <span>Kanban board role-based permissions</span>
            </div>
          </div>
        </div>

        <p className="text-xs text-teal-200">
          © 2027 TaskFlow Workspace. Crafted for high-output teams.
        </p>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md space-y-8">
          <div>
            <div className="lg:hidden flex items-center gap-2 text-[#0F766E] font-bold text-xl mb-6">
              <Layers className="w-6 h-6" />
              <span>TaskFlow</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Welcome back</h2>
            <p className="text-sm text-gray-500 mt-1.5">
              Sign in to access your team boards and tasks.
            </p>
          </div>

          {error && (
            <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Work Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="payal@company.com"
                className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 focus:border-[#0F766E] transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 focus:border-[#0F766E] transition"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 bg-[#0F766E] hover:bg-[#115E59] text-white font-medium text-sm rounded-lg flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-60"
            >
              <span>{loading ? 'Signing in...' : 'Sign in to workspace'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-center text-sm text-gray-600">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="font-semibold text-[#0F766E] hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
