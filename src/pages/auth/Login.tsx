import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Eye, EyeOff, Feather } from 'lucide-react';
import api from '@/lib/api';
import toast from 'react-hot-toast';
import { useAuthStore } from '@/stores/authStore';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const token = useAuthStore((s) => s.accessToken);

  if(token) {
    navigate('/dashboard');
  }

  const handleLogin = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await api.post('/auth/login', {
        phoneNumber,
        password,
      });
      if(response.data.error) {
        toast.error(response.data.error);
        return;
      }
      toast.success('Login successful!');
      useAuthStore.setState({
        accessToken: response.data.accessToken,
        user: response.data.user,
      });
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response.data.message || 'An error occurred while processing your login. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="p-6">
        <Link to="/" className="inline-flex items-center gap-2 text-[#0d4d3d]">
          <Feather className="w-6 h-6" />
          <span>Gorion Bank</span>
        </Link>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 pb-12">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-[#0d4d3d]">Welcome Back</h2>
            <p className="text-gray-600">Sign in to your account</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <label htmlFor="phone" className="text-[#1a2e2a] block">
                Phone Number
              </label>
              <input
                id="phone"
                type="tel"
                placeholder="+63 XXX XXX XXXX"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full px-4 py-4 bg-[#f0fdf9] border border-[#14b8a6]/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#14b8a6] transition-all"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="text-[#1a2e2a] block">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-4 bg-[#f0fdf9] border border-[#14b8a6]/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#14b8a6] transition-all pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#0d4d3d] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex justify-end">
              <Link
                to="/forgot-password"
                className="text-sm text-[#14b8a6] hover:text-[#0f766e] transition-colors"
              >
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={!phoneNumber || !password}
              className="disabled:opacity-50 w-full bg-[#0d4d3d] text-white py-4 rounded-2xl hover:bg-[#0f766e] transition-all active:scale-98"
            >
              Login
            </button>
          </form>

          <div className="text-center">
            <p className="text-gray-600 text-sm">
              Don't have an account?{' '}
              <Link to="/register" className="text-[#14b8a6] hover:text-[#0f766e] transition-colors">
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
