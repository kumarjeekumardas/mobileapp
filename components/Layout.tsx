import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, User, PlusCircle } from 'lucide-react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="flex flex-col h-screen bg-gray-50 overflow-hidden">
      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-24 no-scrollbar">
        {children}
      </main>

      {/* Bottom Navigation */}
      <footer className="fixed bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-t border-gray-200">
        <div className="max-w-md mx-auto px-6 py-4 flex justify-between items-center relative">
          <button 
            onClick={() => navigate('/')}
            className={`flex flex-col items-center space-y-1 transition-colors ${isActive('/') ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <Home size={24} strokeWidth={isActive('/') ? 2.5 : 2} />
            <span className="text-[10px] font-bold">Home</span>
          </button>

          <button 
            onClick={() => navigate('/create-job')}
            className="flex flex-col items-center absolute left-1/2 -translate-x-1/2 -top-6 group"
          >
            <div className="bg-blue-600 rounded-full p-4 shadow-xl shadow-blue-300 text-white hover:bg-blue-700 transition-all group-active:scale-95 border-4 border-gray-50">
              <PlusCircle size={32} />
            </div>
          </button>

          <button 
            onClick={() => navigate('/profile')}
            className={`flex flex-col items-center space-y-1 transition-colors ${isActive('/profile') ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <User size={24} strokeWidth={isActive('/profile') ? 2.5 : 2} />
            <span className="text-[10px] font-bold">Profile</span>
          </button>
        </div>
      </footer>
    </div>
  );
};