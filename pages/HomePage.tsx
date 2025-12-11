import React, { useState, useEffect } from 'react';
import { MapPin, Search, Filter, Phone, Star } from 'lucide-react';
import { getJobs, getCategories, Job } from '../services/api';
import { Logo } from '../components/Logo';

export const HomePage: React.FC = () => {
  const [location, setLocation] = useState('Detecting location...');
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showLocationOnly, setShowLocationOnly] = useState(false);

  useEffect(() => {
    // Fetch data
    const loadData = async () => {
      const [jobsData, catsData] = await Promise.all([getJobs(), getCategories()]);
      setJobs(jobsData);
      setFilteredJobs(jobsData);
      setCategories(catsData);
    };
    loadData();

    // Geolocation
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation(`Lat: ${position.coords.latitude.toFixed(2)}, Long: ${position.coords.longitude.toFixed(2)}`);
        },
        () => setLocation('Location unavailable')
      );
    } else {
      setLocation('Location not supported');
    }
  }, []);

  // Filter Logic
  useEffect(() => {
    let result = jobs;

    // Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(j => 
        j.title.toLowerCase().includes(q) || 
        j.location.toLowerCase().includes(q) || 
        j.type.toLowerCase().includes(q)
      );
    }

    // Category
    if (selectedCategory !== 'All') {
      result = result.filter(j => j.category === selectedCategory);
    }

    // Location Checkbox
    if (showLocationOnly) {
      result = result.filter(j => j.location && j.location.length > 0 && j.location !== 'Remote');
    }

    setFilteredJobs(result);
  }, [jobs, searchQuery, selectedCategory, showLocationOnly]);

  const handleCall = (mobile: string) => {
    window.location.href = `tel:${mobile}`;
  };

  return (
    <div className="bg-gray-50 min-h-full pb-10">
      {/* Sticky Header Wrapper */}
      <div className="sticky top-0 z-40 w-full">
        {/* Modern Hero Section */}
        <div className="bg-white px-6 pt-12 pb-12 rounded-b-[2.5rem] shadow-xl relative z-10">
          <div className="flex justify-between items-center mb-2">
              <div className="text-blue-900">
                <Logo className="h-12 w-auto" />
              </div>
              <div className="bg-gray-100 p-2 rounded-xl border border-gray-200">
                  <div className="flex items-center text-gray-700 text-xs font-bold">
                      <MapPin size={14} className="mr-1" />
                      <span className="max-w-[100px] truncate">{location}</span>
                  </div>
              </div>
          </div>
        </div>

        {/* Search Bar - Positioned relative to the header */}
        <div className="px-6 -mt-7 relative z-20">
          <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-lg shadow-gray-200/50 p-2 flex items-center border border-gray-100">
              <Search className="text-gray-400 ml-3 shrink-0" size={20} />
              <input
                  type="text"
                  placeholder="Search for cleaning, repair..."
                  className="flex-1 p-3 text-black placeholder-gray-400 outline-none text-sm font-medium bg-transparent min-w-0"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button className="bg-gray-100 p-2.5 rounded-xl text-gray-600 hover:bg-gray-200 transition-colors shrink-0">
                  <Filter size={18} />
              </button>
          </div>
        </div>
      </div>

      {/* Spacer for content below search bar */}
      <div className="mt-8"></div>

      {/* Categories Section */}
      <div className="px-6">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-gray-900 font-bold text-lg">Categories</h2>
            <button className="text-blue-600 text-xs font-bold hover:underline">See All</button>
        </div>
        <div className="flex space-x-5 overflow-x-auto no-scrollbar pb-2">
            {categories.map((cat, index) => (
                <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`flex flex-col items-center space-y-2 min-w-[70px] group transition-all duration-300 ${selectedCategory === cat ? 'scale-105' : 'opacity-70 hover:opacity-100'}`}
                >
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl transition-all duration-300 ${
                        selectedCategory === cat 
                            ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
                            : 'bg-white text-gray-500 shadow-sm border border-gray-100 group-hover:bg-blue-50'
                    }`}>
                        {/* Simple icon mapping based on first char or All */}
                        {cat === 'All' ? '⚡' : cat[0]}
                    </div>
                    <span className={`text-xs font-bold ${selectedCategory === cat ? 'text-blue-600' : 'text-gray-500'}`}>
                        {cat}
                    </span>
                </button>
            ))}
        </div>
      </div>

      {/* Near Me Filter */}
       <div className="px-6 mt-2 mb-2">
          <label className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100 transition-colors active:bg-gray-50">
            <input
              type="checkbox"
              checked={showLocationOnly}
              onChange={(e) => setShowLocationOnly(e.target.checked)}
              className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4"
            />
            <span className="text-xs font-bold text-gray-700">Show near me only</span>
          </label>
        </div>

      {/* Services List */}
      <div className="px-6 space-y-5 mt-6">
        <div className="flex justify-between items-end">
             <h2 className="text-gray-900 font-bold text-lg">Popular Services</h2>
        </div>

        {filteredJobs.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-gray-400 bg-white rounded-3xl border-2 border-dashed border-gray-100 mx-auto">
            <Search size={48} className="mb-3 opacity-20" />
            <p className="font-medium text-gray-500">No services found</p>
            <p className="text-xs mt-1">Try adjusting your search filters</p>
          </div>
        ) : (
          filteredJobs.map(job => (
            <div key={job.id} className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300">
              <div className="flex gap-4">
                <div className="relative shrink-0">
                    <img
                    src={job.image || 'https://via.placeholder.com/150'}
                    alt={job.title}
                    className="w-24 h-24 rounded-2xl object-cover bg-gray-100 shadow-inner"
                    />
                    <div className="absolute top-0 left-0 bg-white/95 backdrop-blur-sm px-2 py-1 rounded-br-lg rounded-tl-2xl border-r border-b border-gray-100">
                        <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-wide">{job.category}</span>
                    </div>
                </div>

                <div className="flex-1 flex flex-col justify-between py-0.5">
                  <div>
                    <h3 className="font-bold text-gray-900 leading-tight mb-1 text-base">{job.title}</h3>
                    <div className="flex items-center text-gray-500 text-xs mb-2">
                        <MapPin size={12} className="mr-1 text-blue-400" />
                        <span className="truncate">{job.location}</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="text-blue-600 font-extrabold text-xl">
                        ₹{job.price}
                    </div>
                    <div className="flex items-center space-x-1 text-orange-400 text-xs font-bold bg-orange-50 px-2 py-1 rounded-full">
                        <Star size={10} fill="currentColor" />
                        <span>4.8</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex gap-3">
                 <div className="px-3 py-2.5 bg-gray-50 rounded-xl text-xs font-bold text-gray-500 flex-1 text-center border border-gray-100 uppercase tracking-wide flex items-center justify-center">
                    {job.type}
                 </div>
                 <button
                  onClick={() => handleCall(job.mobile)}
                  className="flex-[1.5] bg-gray-900 text-white px-4 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center space-x-2 hover:bg-black transition-transform active:scale-95 shadow-lg shadow-gray-200"
                 >
                   <Phone size={16} />
                   <span>Book Now</span>
                 </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};