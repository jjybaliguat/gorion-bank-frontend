import { useState } from 'react';
import { useNavigate } from 'react-router';
import {
  User,
  Phone,
  Mail,
  MapPin,
  ChevronRight,
  Shield,
  Bell,
  Palette,
  LogOut,
  Settings,
  Feather,
  Home,
  Receipt,
  Edit,
} from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import api from '@/lib/api';

export default function Profile() {
  const [activeTab, setActiveTab] = useState('profile');
  const navigate = useNavigate();
  const auth = useAuthStore();
  const user = auth.user;

  const handleLogout = async() => {
    try {
      api.post('/auth/logout');
      useAuthStore.getState().logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  }

  const initials = `${user?.firstName?.[0] ?? ""}${user?.lastName?.[0] ?? ""}`;

    const fullName = [
    user?.firstName,
    user?.middleName,
    user?.lastName,
    ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="min-h-screen bg-[#f0fdf9] flex flex-col pb-20">
      <div className="bg-gradient-to-br from-[#0d4d3d] to-[#14b8a6] pt-12 pb-16 px-6">
        <div className="flex items-center justify-center mb-6">
          <div className="flex items-center gap-2 text-white">
            <Feather className="w-6 h-6" />
            <span>Gorion Bank</span>
          </div>
        </div>

        <div className="text-center space-y-4">
            <div className="relative inline-flex items-center justify-center w-24 h-24 rounded-full 
                            bg-gradient-to-br from-teal-400 to-emerald-500 text-white text-3xl font-semibold 
                            shadow-lg ring-2 ring-white/30">
                {initials || "U"}
            </div>

            <div className="space-y-1">
                <h2 className="text-white text-lg font-semibold tracking-tight">
                {fullName || "Unnamed User"}
                </h2>

                <p className="text-teal-100 text-sm">
                {user?.email || "No email provided"}
                </p>
            </div>
        </div>
      </div>

      <div className="flex-1 px-6 -mt-8 space-y-6">
        <div className="bg-white rounded-3xl p-6 shadow-lg space-y-4">
          <h3 className="text-[#0d4d3d]">Personal Information</h3>

          <div className="space-y-3">
            <div className="flex items-center gap-4 p-4 bg-[#f0fdf9] rounded-2xl">
              <div className="w-10 h-10 bg-[#14b8a6] rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500">Full Name</p>
                <p className="text-[#0d4d3d]">{fullName}</p>
              </div>
              <Edit className="w-5 h-5 text-gray-400" />
            </div>

            <div className="flex items-center gap-4 p-4 bg-[#f0fdf9] rounded-2xl">
              <div className="w-10 h-10 bg-[#14b8a6] rounded-full flex items-center justify-center">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500">Phone Number</p>
                <p className="text-[#0d4d3d]">{user?.phoneNumber}</p>
              </div>
              <Edit className="w-5 h-5 text-gray-400" />
            </div>

            <div className="flex items-center gap-4 p-4 bg-[#f0fdf9] rounded-2xl">
              <div className="w-10 h-10 bg-[#14b8a6] rounded-full flex items-center justify-center">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500">Email Address</p>
                <p className="text-[#0d4d3d]">{user?.email}</p>
              </div>
              <Edit className="w-5 h-5 text-gray-400" />
            </div>

            {/* <div className="flex items-center gap-4 p-4 bg-[#f0fdf9] rounded-2xl">
              <div className="w-10 h-10 bg-[#14b8a6] rounded-full flex items-center justify-center">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500">Address</p>
                <p className="text-[#0d4d3d]">{user?.address}</p>
              </div>
              <Edit className="w-5 h-5 text-gray-400" />
            </div> */}
          </div>
        </div>

        {/* <div className="bg-white rounded-3xl p-6 shadow-lg space-y-4">
          <h3 className="text-[#0d4d3d]">Settings</h3>

          <div className="space-y-2">
            <button className="w-full flex items-center gap-4 p-4 bg-[#f0fdf9] rounded-2xl hover:bg-teal-50 transition-all">
              <div className="w-10 h-10 bg-[#0f766e] rounded-full flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 text-left">
                <p className="text-[#0d4d3d]">Security</p>
                <p className="text-xs text-gray-500">Password & PIN settings</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            <button className="w-full flex items-center gap-4 p-4 bg-[#f0fdf9] rounded-2xl hover:bg-teal-50 transition-all">
              <div className="w-10 h-10 bg-[#0f766e] rounded-full flex items-center justify-center">
                <Bell className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 text-left">
                <p className="text-[#0d4d3d]">Notifications</p>
                <p className="text-xs text-gray-500">Manage your alerts</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            <button className="w-full flex items-center gap-4 p-4 bg-[#f0fdf9] rounded-2xl hover:bg-teal-50 transition-all">
              <div className="w-10 h-10 bg-[#0f766e] rounded-full flex items-center justify-center">
                <Palette className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 text-left">
                <p className="text-[#0d4d3d]">Appearance</p>
                <p className="text-xs text-gray-500">Theme & display</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            <button className="w-full flex items-center gap-4 p-4 bg-[#f0fdf9] rounded-2xl hover:bg-teal-50 transition-all">
              <div className="w-10 h-10 bg-[#0f766e] rounded-full flex items-center justify-center">
                <Settings className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 text-left">
                <p className="text-[#0d4d3d]">Preferences</p>
                <p className="text-xs text-gray-500">Language & region</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-lg">
          <div className="bg-gradient-to-br from-[#0d4d3d] to-[#0f766e] rounded-2xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-white">
                <p className="text-sm text-teal-100">Account Number</p>
                <p className="text-xl font-mono">1234 5678 9012</p>
              </div>
              <Feather className="w-8 h-8 text-white/50" />
            </div>
            <div className="text-white">
              <p className="text-sm text-teal-100">Member Since</p>
              <p>January 2024</p>
            </div>
          </div>
        </div> */}

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-3 bg-white border-2 border-red-200 text-red-600 py-4 rounded-2xl hover:bg-red-50 transition-all active:scale-98"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>

        <div className="text-center text-gray-500 text-sm pb-4">
          <p>Gorion Bank v1.0.0</p>
          <p className="text-xs mt-1">© 2026 Gorion Bank. All rights reserved.</p>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4 safe-area-bottom">
        <div className="flex items-center justify-around max-w-md mx-auto">
          <button
            onClick={() => navigate('/dashboard')}
            className={`flex flex-col items-center gap-1 transition-colors ${
              activeTab === 'home' ? 'text-[#14b8a6]' : 'text-gray-400'
            }`}
          >
            <Home className="w-6 h-6" />
            <span className="text-xs">Home</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`flex flex-col items-center gap-1 transition-colors ${
              activeTab === 'profile' ? 'text-[#14b8a6]' : 'text-gray-400'
            }`}
          >
            <User className="w-6 h-6" />
            <span className="text-xs">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}
