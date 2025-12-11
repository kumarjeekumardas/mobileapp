import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, Users, Briefcase, Tag, LogOut, Home } from 'lucide-react';
import { getJobs, getAllUsers, getCategories, addCategory, Job, User } from '../services/api';
import { useAuth } from '../context/AuthContext';

export const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<'jobs' | 'users' | 'cats'>('jobs');
  const [newCat, setNewCat] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [j, u, c] = await Promise.all([getJobs(), getAllUsers(), getCategories()]);
    setJobs(j);
    setUsers(u);
    setCategories(c);
  };

  const handleExport = () => {
    const data = {
      timestamp: new Date().toISOString(),
      summary: {
        totalJobs: jobs.length,
        totalUsers: users.length,
      },
      jobs,
      users,
      categories
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sow-admin-export.json';
    a.click();
  };

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newCat) {
      await addCategory(newCat);
      setNewCat('');
      loadData();
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      {/* Sidebar / Topbar for mobile */}
      <div className="bg-gray-800 p-4 shadow-lg flex justify-between items-center sticky top-0 z-50">
        <h1 className="text-xl font-bold text-white tracking-wider">SOW ADMIN</h1>
        <div className="flex space-x-3">
           <button onClick={() => navigate('/')} className="p-2 bg-gray-700 rounded hover:bg-gray-600" title="Go to Website">
             <Home size={18} />
           </button>
           <button onClick={handleExport} className="p-2 bg-blue-600 rounded hover:bg-blue-700" title="Export JSON">
             <Download size={18} />
           </button>
           <button onClick={handleLogout} className="p-2 bg-red-600 rounded hover:bg-red-700" title="Logout">
             <LogOut size={18} />
           </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 p-4">
        <div className="bg-gray-800 p-4 rounded-lg border-l-4 border-blue-500">
          <div className="flex items-center space-x-2 text-blue-400 mb-1">
            <Briefcase size={16} />
            <span className="text-xs uppercase font-bold">Jobs</span>
          </div>
          <p className="text-2xl font-bold">{jobs.length}</p>
        </div>
        <div className="bg-gray-800 p-4 rounded-lg border-l-4 border-green-500">
          <div className="flex items-center space-x-2 text-green-400 mb-1">
            <Users size={16} />
            <span className="text-xs uppercase font-bold">Users</span>
          </div>
          <p className="text-2xl font-bold">{users.length}</p>
        </div>
        <div className="bg-gray-800 p-4 rounded-lg border-l-4 border-purple-500">
          <div className="flex items-center space-x-2 text-purple-400 mb-1">
            <Tag size={16} />
            <span className="text-xs uppercase font-bold">Cats</span>
          </div>
          <p className="text-2xl font-bold">{categories.length}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-700 px-4 mt-2">
        <button 
          onClick={() => setActiveTab('jobs')}
          className={`py-3 px-4 text-sm font-medium transition-colors ${activeTab === 'jobs' ? 'text-blue-400 border-b-2 border-blue-400' : 'text-gray-400 hover:text-gray-200'}`}
        >
          All Jobs
        </button>
        <button 
          onClick={() => setActiveTab('users')}
          className={`py-3 px-4 text-sm font-medium transition-colors ${activeTab === 'users' ? 'text-blue-400 border-b-2 border-blue-400' : 'text-gray-400 hover:text-gray-200'}`}
        >
          Users
        </button>
        <button 
          onClick={() => setActiveTab('cats')}
          className={`py-3 px-4 text-sm font-medium transition-colors ${activeTab === 'cats' ? 'text-blue-400 border-b-2 border-blue-400' : 'text-gray-400 hover:text-gray-200'}`}
        >
          Categories
        </button>
      </div>

      {/* Content */}
      <div className="p-4 overflow-x-auto">
        {activeTab === 'jobs' && (
          <table className="w-full text-left text-sm text-gray-400">
            <thead className="bg-gray-800 text-gray-200 uppercase text-xs">
              <tr>
                <th className="px-4 py-3 rounded-tl-lg">Title</th>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3 rounded-tr-lg">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {jobs.map(job => (
                <tr key={job.id} className="bg-gray-900 hover:bg-gray-800 transition-colors">
                  <td className="px-4 py-3 font-medium text-white">{job.title}</td>
                  <td className="px-4 py-3">{users.find(u => u.id === job.userId)?.name || 'Unknown'}</td>
                  <td className="px-4 py-3 text-green-400">₹{job.price}</td>
                  <td className="px-4 py-3">{new Date(job.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {activeTab === 'users' && (
          <table className="w-full text-left text-sm text-gray-400">
            <thead className="bg-gray-800 text-gray-200 uppercase text-xs">
              <tr>
                <th className="px-4 py-3 rounded-tl-lg">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3 rounded-tr-lg">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {users.map(user => (
                <tr key={user.id} className="bg-gray-900 hover:bg-gray-800 transition-colors">
                  <td className="px-4 py-3 font-medium text-white">{user.name}</td>
                  <td className="px-4 py-3">{user.email}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${user.role === 'ADMIN' ? 'bg-red-900 text-red-200 border border-red-800' : 'bg-blue-900 text-blue-200 border border-blue-800'}`}>
                      {user.role}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {activeTab === 'cats' && (
          <div className="space-y-6">
             <div className="bg-gray-800 p-4 rounded-lg">
               <h3 className="text-white font-bold mb-3">Add New Category</h3>
               <form onSubmit={handleAddCategory} className="flex gap-2">
                 <input 
                   className="flex-1 bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                   placeholder="e.g. Car Wash"
                   value={newCat}
                   onChange={e => setNewCat(e.target.value)}
                 />
                 <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-bold transition-colors">
                   Add
                 </button>
               </form>
             </div>
             
             <div>
               <h3 className="text-gray-400 text-sm uppercase font-bold mb-3">Existing Categories</h3>
               <div className="flex flex-wrap gap-2">
                 {categories.map(c => (
                   <span key={c} className="bg-gray-800 px-4 py-2 rounded-lg text-sm text-gray-200 border border-gray-700 shadow-sm hover:border-gray-500 transition-colors cursor-default">
                     {c}
                   </span>
                 ))}
               </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};