import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Info, MapPin, Map, Share2, Timer, AlertTriangle } from 'lucide-react';
import { trains } from '../data/trainData';
import { getTrainStatus } from '../utils/timeEngine';
import Timeline from '../components/Timeline';
import AlertToggle from '../components/AlertToggle';
import { sendNotification } from '../utils/notification';

const TrainDetails = () => {
  const { id } = useParams();
  const train = trains.find(t => t.id === id);
  const [status, setStatus] = useState(train ? getTrainStatus(train) : null);
  const [alertsEnabled, setAlertsEnabled] = useState(false);

  useEffect(() => {
    if (!train) return;

    const interval = setInterval(() => {
      const newStatus = getTrainStatus(train);
      
      // Smart Alert Logic
      if (alertsEnabled) {
        if (newStatus.countdown === 20 && status.countdown !== 20) {
          sendNotification('Train Update', `The ${train.name} is 20 minutes away from ${train.destination}.`);
        } else if (newStatus.countdown === 10 && status.countdown !== 10) {
          sendNotification('Action Required', `${train.name} will arrive in 10 minutes. Head to Platform ${train.platform}.`);
        } else if (newStatus.countdown === 0 && status.countdown !== 0) {
          sendNotification('Arrived', `${train.name} has arrived at ${train.destination}.`);
        }
      }
      
      setStatus(newStatus);
    }, 1000);

    return () => clearInterval(interval);
  }, [train, alertsEnabled, status]);

  if (!train) {
    return <div className="text-center py-20 h1">Train Not Found</div>;
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <Link to="/results" className="flex items-center gap-1 text-sm font-bold text-primary-600 mb-2 hover:translate-x-[-4px] transition-transform">
            <ChevronLeft className="h-4 w-4" /> Results
          </Link>
          <div className="flex items-center gap-4">
            <h1 className="text-4xl font-extrabold">{train.name}</h1>
            <div className="px-3 py-1 bg-gray-200 dark:bg-gray-800 rounded-full text-xs font-mono font-bold tracking-widest uppercase">
              #{train.number}
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <AlertToggle enabled={alertsEnabled} onChange={setAlertsEnabled} />
          <button className="p-3 glass-card rounded-full hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            <Share2 className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Live Status & Info */}
        <div className="lg:col-span-2 space-y-8">
          {/* Status Dashboard */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card rounded-[2.5rem] p-8 overflow-hidden relative"
          >
            <div className={`absolute top-0 right-0 px-6 py-2 rounded-bl-3xl text-sm font-bold text-white ${status.color}`}>
              {status.status.toUpperCase()}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 divide-y md:divide-y-0 md:divide-x divide-gray-100 dark:divide-gray-800">
              <div className="space-y-6 pt-6 md:pt-0">
                <div className="flex items-center gap-3 text-gray-500 font-bold uppercase text-xs tracking-widest">
                  <Timer className="h-4 w-4" /> Live Countdown
                </div>
                <div>
                  <p className="text-6xl font-black text-primary-600">{status.countdown || '00'}<span className="text-2xl ml-2 text-gray-400">min</span></p>
                  <p className="text-sm font-medium mt-1 text-gray-500">Estimated Arrival Time</p>
                </div>
                <div className="flex gap-4">
                  <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl flex-1 border border-gray-100 dark:border-gray-800">
                    <p className="text-xs font-bold text-gray-400 uppercase mb-1">Platform</p>
                    <p className="text-2xl font-black">{train.platform}</p>
                  </div>
                  <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl flex-1 border border-gray-100 dark:border-gray-800">
                    <p className="text-xs font-bold text-gray-400 uppercase mb-1">Delay</p>
                    <p className={`text-2xl font-black ${train.delay > 0 ? 'text-amber-500' : 'text-green-500'}`}>{train.delay}m</p>
                  </div>
                </div>
              </div>

              <div className="space-y-8 md:pl-8 pt-8 md:pt-0">
                <div className="flex justify-between items-center text-gray-500 font-bold uppercase text-xs tracking-widest">
                  <span>Routing</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    <span className="text-green-500">Normal</span>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="mt-1 p-2 bg-primary-100 text-primary-600 rounded-lg">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase">From</p>
                      <p className="text-xl font-bold">{train.source}</p>
                      <p className="text-sm font-mono text-gray-500">{train.departureTime}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="mt-1 p-2 bg-green-100 text-green-600 rounded-lg">
                      <Map className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase">To</p>
                      <p className="text-xl font-bold">{train.destination}</p>
                      <p className="text-sm font-mono text-gray-500">{train.arrivalTime}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Map Placeholder / Visualizer */}
          <div className="glass-card rounded-[2.5rem] p-8 h-80 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-primary-50/50 dark:bg-primary-950/20 grid grid-cols-12 grid-rows-6 opacity-30">
               {[...Array(72)].map((_, i) => <div key={i} className="border border-primary-200/20 dark:border-primary-800/10"></div>)}
            </div>
            <div className="z-10 text-center space-y-4">
              <div className="p-4 bg-white dark:bg-gray-800 rounded-full w-20 h-20 flex items-center justify-center mx-auto shadow-xl">
                 <Map className="h-10 w-10 text-primary-500" />
              </div>
              <h3 className="text-xl font-bold">Interactive Route Map</h3>
              <p className="text-gray-500 max-w-sm">Detailed GIS-enabled tracking will be available in the next update.</p>
            </div>
          </div>
        </div>

        {/* Right Column: Timeline */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <Info className="h-5 w-5 text-primary-500" />
            <h2 className="text-2xl font-bold tracking-tight">Station Timeline</h2>
          </div>
          
          <Timeline stations={train.stations} />
          
          <div className="glass-card p-6 rounded-3xl mt-12 bg-amber-50/50 dark:bg-amber-900/10 border-amber-100 dark:border-amber-900/20">
             <div className="flex items-center gap-3 mb-2 text-amber-600">
               <AlertTriangle className="h-5 w-5" />
               <h4 className="font-bold">Travel Advisory</h4>
             </div>
             <p className="text-sm text-amber-700 dark:text-amber-500 leading-relaxed">
               Please be at the platform at least 15 minutes before the expected arrival time. Follow all social distancing protocols.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrainDetails;
