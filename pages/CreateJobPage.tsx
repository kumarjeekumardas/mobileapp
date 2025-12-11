import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Sparkles, Upload, MapPin } from 'lucide-react';
import { createJob, getCategories, getJobTypes } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { GoogleGenAI } from "@google/genai";

export const CreateJobPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [categories, setCategories] = useState<string[]>([]);
  const [types, setTypes] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    category: '',
    type: '',
    price: '',
    mobile: '',
    location: '',
    image: ''
  });

  useEffect(() => {
    const init = async () => {
      const [c, t] = await Promise.all([getCategories(), getJobTypes()]);
      setCategories(c.filter(cat => cat !== 'All'));
      setTypes(t);
      setFormData(prev => ({...prev, category: c[1] || '', type: t[0] || ''}));
    };
    init();
  }, []);

  // AI Magic Fill for Title improvement or suggestion
  const handleMagicFill = async () => {
    if (!formData.title) return;
    setAiLoading(true);
    try {
      // Initialize Gemini
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Suggest a professional service title and an estimated price (just the number) for a job described as: "${formData.title}". Return format: Title | Price.`,
      });
      
      const text = response.text || "";
      const parts = text.split('|');
      if (parts.length >= 1) {
        setFormData(prev => ({
          ...prev,
          title: parts[0].trim(),
          price: parts[1] ? parts[1].trim().replace(/[^0-9]/g, '') : prev.price
        }));
      }
    } catch (error) {
      console.error("AI Error", error);
    } finally {
      setAiLoading(false);
    }
  };

  const handleLocationDetect = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData(prev => ({
            ...prev,
            location: `Lat: ${position.coords.latitude.toFixed(2)}, Long: ${position.coords.longitude.toFixed(2)}`
          }));
        },
        () => alert('Location unavailable')
      );
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createJob({
        ...formData,
        userId: user?.id || 'unknown',
        price: Number(formData.price) || 0
      });
      navigate('/');
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-full pb-6 bg-gray-50">
      <div className="bg-white p-6 pb-4 shadow-sm mb-4">
        <h1 className="text-xl font-bold text-gray-900">Create New Service</h1>
        <p className="text-gray-500 text-xs">Fill in the details to post your job</p>
      </div>

      <form onSubmit={handleSubmit} className="px-6 space-y-5">
        
        {/* Title with AI */}
        <div>
          <label className="block text-gray-700 text-sm font-bold mb-2">Job Title</label>
          <div className="relative">
            <input 
              type="text" 
              className="w-full bg-white border border-gray-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 pr-12 text-black placeholder-gray-400"
              value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
              placeholder="e.g. Fix leaking tap"
              required
            />
            <button 
              type="button"
              onClick={handleMagicFill}
              disabled={aiLoading || !formData.title}
              className="absolute right-3 top-3 text-blue-600 p-1 bg-blue-50 rounded-lg hover:bg-blue-100 disabled:opacity-50"
            >
              <Sparkles size={20} className={aiLoading ? 'animate-pulse' : ''} />
            </button>
          </div>
          <p className="text-[10px] text-gray-400 mt-1 ml-1">Tip: Click the sparkle to auto-enhance title & price</p>
        </div>

        {/* Categories & Type Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Category</label>
            <select 
              className="w-full bg-white border border-gray-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-black appearance-none"
              value={formData.category}
              onChange={e => setFormData({...formData, category: e.target.value})}
            >
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Type</label>
            <select 
              className="w-full bg-white border border-gray-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-black appearance-none"
              value={formData.type}
              onChange={e => setFormData({...formData, type: e.target.value})}
            >
              {types.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        </div>

        {/* Price & Mobile Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Price (₹)</label>
            <input 
              type="number" 
              className="w-full bg-white border border-gray-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-black placeholder-gray-400"
              value={formData.price}
              onChange={e => setFormData({...formData, price: e.target.value})}
              placeholder="0.00"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Mobile</label>
            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="text-gray-500 font-bold">+91</span>
                </div>
                <input 
                  type="tel" 
                  className="w-full bg-white border border-gray-200 p-4 pl-14 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-black placeholder-gray-400"
                  value={formData.mobile}
                  onChange={e => setFormData({...formData, mobile: e.target.value})}
                  placeholder="98765 43210"
                  required
                  maxLength={10}
                />
            </div>
          </div>
        </div>

        {/* Location */}
        <div>
          <label className="block text-gray-700 text-sm font-bold mb-2">Location</label>
          <div className="relative">
             <input 
              type="text" 
              className="w-full bg-white border border-gray-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 pl-10 text-black placeholder-gray-400"
              value={formData.location}
              onChange={e => setFormData({...formData, location: e.target.value})}
              placeholder="Enter address"
              required
            />
            <MapPin className="absolute left-3 top-4 text-gray-400" size={20} />
            <button 
              type="button"
              onClick={handleLocationDetect}
              className="absolute right-3 top-2.5 text-xs font-bold bg-gray-100 px-3 py-2 rounded-lg hover:bg-gray-200 text-gray-700"
            >
              Auto Detect
            </button>
          </div>
        </div>

        {/* Image Upload */}
        <div>
           <label className="block text-gray-700 text-sm font-bold mb-2">Service Image</label>
           <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 flex flex-col items-center justify-center text-gray-400 bg-gray-50 hover:bg-gray-100 transition-colors relative overflow-hidden">
              {formData.image ? (
                <img src={formData.image} alt="Preview" className="absolute inset-0 w-full h-full object-cover" />
              ) : (
                <>
                  <Camera size={32} className="mb-2" />
                  <span className="text-xs">Tap to upload image</span>
                </>
              )}
              <input 
                type="file" 
                accept="image/*"
                className="absolute inset-0 opacity-0 cursor-pointer"
                onChange={handleImageChange}
              />
           </div>
        </div>

        <button 
          disabled={loading}
          className="w-full bg-gray-900 text-white font-bold p-4 rounded-xl shadow-lg hover:bg-black transition-transform active:scale-95 disabled:opacity-70 mt-4"
        >
          {loading ? 'Publishing...' : 'Publish Job'}
        </button>

      </form>
    </div>
  );
};