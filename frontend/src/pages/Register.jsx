import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Layers, ShieldCheck } from 'lucide-react';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'member',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await API.post('/auth/register', formData);
      login(data);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-[#FAF9F6]">
      <div className="hidden lg:flex lg:w-1/2 bg-[#0F766E] text-white p-12 flex-col justify-between">
        <div className="flex items-center gap-2.5 text-xl font-bold tracking-tight">
          <div className="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center">
            <Layers className="w-5 h-5 text-white" />
          </div>
          <span>TaskFlow</span>
        </div>

        <div className="max-w-md space-y-5">
          <h1 className="text-4xl font-bold leading-tight">
            Built for teams that value speed and focus.
          </h1>
          <p className="text-teal-100 text-base leading-relaxed">
            Create workspaces, assign tasks with clear priorities, and collaborate with role-based access control.
          </p>
          <div className="flex items-center gap-3 pt-2 text-sm text-teal-100">
            <ShieldCheck className="w-5 h-5 text-emerald-300 shrink-0" />
            <span>Role-based permissions for Admins & Team Members</span>
          </div>
        </div>

        <p className="text-xs text-teal-200">© 2027 TaskFlow Workspace.</p>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md space-y-7">
          <div>
            <div className="lg:hidden flex items-center gap-2 text-[#0F766E] font-bold text-xl mb-6">
              <Layers className="w-6 h-6" />
              <span>TaskFlow</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Create your account</h2>
            <p className="text-sm text-gray-500 mt-1.5">
              Set up your workspace profile in seconds.
            </p>
          </div>

          {error && (
            <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Payal Meena"
                className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 focus:border-[#0F766E]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="payal@company.com"
                className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 focus:border-[#0F766E]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
              <input
                type="password"
                required
                minLength={6}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="Min. 6 characters"
                className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 focus:border-[#0F766E]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Workspace Role</label>
              <div className="grid grid-cols-2 gap-3">
                {['member', 'admin'].map((roleOption) => (
                  <button
                    key={roleOption}
                    type="button"
                    onClick={() => setFormData({ ...formData, role: roleOption })}
                    className={`py-2.5 px-3 rounded-lg border text-sm font-medium capitalize transition cursor-pointer ${
                      formData.role === roleOption
                        ? 'border-[#0F766E] bg-[#0F766E]/5 text-[#0F766E]'
                        : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {roleOption}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 bg-[#0F766E] hover:bg-[#115E59] text-white font-medium text-sm rounded-lg flex items-center justify-center gap-2 transition cursor-pointer mt-2 disabled:opacity-60"
            >
              <span>{loading ? 'Creating account...' : 'Get started'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-center text-sm text-gray-600">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-[#0F766E] hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
