import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Filter, SlidersHorizontal, Train as TrainIcon, ChevronLeft } from 'lucide-react';
import TrainCard from '../components/TrainCard';
import { trains } from '../data/trainData';

const Results = () => {
  const [searchParams] = useSearchParams();
  const [isLoading, setIsLoading] = useState(true);
  const from = searchParams.get('from');
  const to = searchParams.get('to');

  // Filter trains based on query
  // For demo, we show all if no specific match, or filter by source/dest name
  const filteredTrains = trains.filter(t => {
    if (!from || !to) return true;
    return t.source.includes(from) && t.destination.includes(to);
  });

  useEffect(() => {
    // Simulate loading for better UX
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <Link to="/" className="flex items-center gap-1 text-sm font-bold text-primary-600 mb-2 hover:translate-x-[-4px] transition-transform">
            <ChevronLeft className="h-4 w-4" /> Back to Search
          </Link>
          <h1 className="text-3xl font-extrabold tracking-tight">
            Trains from <span className="text-primary-600">{from || 'Anywhere'}</span> to <span className="text-primary-600">{to || 'Anywhere'}</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400">{filteredTrains.length} trains found for today</p>
        </div>

        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 glass-card rounded-xl text-sm font-bold">
            <Filter className="h-4 w-4" /> Filter
          </button>
          <button className="flex items-center gap-2 px-4 py-2 glass-card rounded-xl text-sm font-bold">
            <SlidersHorizontal className="h-4 w-4" /> Sort By
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="glass-card p-6 rounded-3xl animate-pulse h-64 bg-gray-200/50 dark:bg-gray-800/50"></div>
          ))}
        </div>
      ) : filteredTrains.length > 0 ? (
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {filteredTrains.map(train => (
            <TrainCard key={train.id} train={train} />
          ))}
        </motion.div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 glass-card rounded-[2.5rem] space-y-4">
          <div className="p-6 bg-gray-100 dark:bg-gray-800 rounded-full">
            <TrainIcon className="h-12 w-12 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight">No Trains Found</h2>
          <p className="text-gray-500 max-w-md text-center">We couldn't find any trains for this route. Try changing your search criteria.</p>
          <Link to="/" className="btn-primary mt-4">New Search</Link>
        </div>
      )}
    </div>
  );
};

export default Results;
