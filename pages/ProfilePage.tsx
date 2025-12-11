import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Shield, User as UserIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const ProfilePage: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-full bg-gray-50 p-6">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Profile</h1>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col items-center text-center mb-6">
        <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-3">
          <UserIcon size={40} />
        </div>
        <h2 className="text-xl font-bold text-gray-900">{user?.name}</h2>
        <p className="text-gray-500 text-sm">{user?.email}</p>
        <span className="mt-2 px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full uppercase tracking-wider font-bold">
          {user?.role}
        </span>
      </div>

      <div className="space-y-3">
        {user?.role === 'ADMIN' && (
          <button 
            onClick={() => navigate('/admin')}
            className="w-full bg-gray-900 text-white p-4 rounded-xl flex items-center justify-center space-x-2 hover:bg-black transition-colors"
          >
            <Shield size={20} />
            <span>Open Admin Dashboard</span>
          </button>
        )}

        <button 
          onClick={handleLogout}
          className="w-full bg-white text-red-500 border border-red-100 p-4 rounded-xl flex items-center justify-center space-x-2 hover:bg-red-50 transition-colors"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>

      <div className="mt-10 text-center text-xs text-gray-400">
        <p>SOW App v1.0.0</p>
        <p>© 2024 Service On Web</p>
      </div>
    </div>
  );
};