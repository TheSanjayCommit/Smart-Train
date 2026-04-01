import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, MapPin, Calendar, Clock, ArrowRightLeft, Star, Bell } from 'lucide-react';
import { stations } from '../data/trainData';
import { getFavorites, getUser } from '../utils/auth';
import { trains } from '../data/trainData';

const Home = () => {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');
  const navigate = useNavigate();
  const userName = getUser()?.name || 'Traveler';

  const favoriteIds = getFavorites();
  const favoriteTrains = trains.filter(t => favoriteIds.includes(t.id));

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/results?from=${from}&to=${to}&date=${date}`);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      {/* Hero Section */}
      <section className="text-center space-y-4 pt-10">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-extrabold tracking-tight"
        >
          Welcome back, <span className="text-primary-600 dark:text-primary-400">{userName}!</span>
        </motion.h1>
        <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
          Where would you like to go today? Smart tracking and real-time updates are just a search away.
        </p>
      </section>

      {/* Search Bar */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="glass-card p-8 rounded-[2.5rem] shadow-2xl relative z-10"
      >
        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="relative">
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 pl-1">From</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-primary-500" />
              <select 
                value={from} 
                onChange={(e) => setFrom(e.target.value)}
                className="w-full pl-10 pr-4 py-4 bg-gray-50 dark:bg-gray-800 rounded-2xl border-none focus:ring-2 focus:ring-primary-500 outline-none appearance-none font-bold"
              >
                <option value="">Select Station</option>
                {stations.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <div className="flex md:items-end justify-center">
            <button 
              type="button" 
              onClick={() => { const temp = from; setFrom(to); setTo(temp); }}
              className="p-3 bg-primary-100 dark:bg-primary-900/30 text-primary-600 rounded-full hover:rotate-180 transition-transform duration-500"
            >
              <ArrowRightLeft className="h-6 w-6" />
            </button>
          </div>

          <div className="relative">
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 pl-1">To</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-primary-500" />
              <select 
                value={to} 
                onChange={(e) => setTo(e.target.value)}
                className="w-full pl-10 pr-4 py-4 bg-gray-50 dark:bg-gray-800 rounded-2xl border-none focus:ring-2 focus:ring-primary-500 outline-none appearance-none font-bold"
              >
                <option value="">Select Station</option>
                {stations.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <div className="flex items-end">
            <button type="submit" className="w-full btn-primary py-4 rounded-2xl font-bold flex items-center justify-center gap-2">
              <Search className="h-5 w-5" /> Search
            </button>
          </div>
        </form>
      </motion.div>

      {/* Favorites / Quick Links */}
      {favoriteTrains.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <Star className="h-6 w-6 text-yellow-400 fill-yellow-400" />
            <h2 className="text-2xl font-bold">Your Favorites</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteTrains.map(train => (
              <motion.div 
                key={train.id}
                whileHover={{ scale: 1.05 }}
                className="glass-card p-6 rounded-3xl cursor-pointer hover:border-primary-500 transition-colors"
                onClick={() => navigate(`/train/${train.id}`)}
              >
                <h3 className="font-bold text-lg">{train.name}</h3>
                <p className="text-sm text-gray-500 font-mono">#{train.number}</p>
                <div className="mt-4 flex justify-between items-end">
                  <div className="text-primary-600 font-bold">{train.departureTime}</div>
                  <div className="text-xs font-bold px-2 py-0.5 bg-gray-100 dark:bg-gray-800 rounded-full">DAILY</div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Extra Features Info */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10">
        {[
          { icon: <Clock className="h-6 w-6" />, title: 'Live Simulation', desc: 'Real-time status tracking with precise ETA countdowns.' },
          { icon: <Bell className="h-6 w-6" />, title: 'Smart Alerts', desc: 'Get notified via browser notifications before arrival.' },
          { icon: <MapPin className="h-6 w-6" />, title: 'Timeline UI', desc: 'Detailed station-by-station progress of your journey.' },
        ].map((feature, i) => (
          <div key={i} className="glass-card p-8 rounded-3xl space-y-4 border-l-4 border-l-primary-500">
            <div className="p-3 bg-primary-100 dark:bg-primary-900/30 text-primary-600 rounded-2xl w-fit">
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold">{feature.title}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{feature.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Home;
