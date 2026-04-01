import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Circle, Clock } from 'lucide-react';

const Timeline = ({ stations }) => {
  return (
    <div className="flex flex-col gap-0">
      {stations.map((station, index) => (
        <motion.div 
          key={index}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="relative flex gap-4 pb-8 last:pb-0"
        >
          {/* Vertical Line */}
          {index !== stations.length - 1 && (
            <div className="absolute left-[11px] top-7 bottom-0 w-[2px] bg-gray-200 dark:bg-gray-800"></div>
          )}
          
          <div className="z-10 mt-1">
            {station.status === 'Departed' ? (
              <CheckCircle2 className="h-6 w-6 text-green-500 bg-white dark:bg-gray-950 rounded-full" />
            ) : station.status === 'Arrived' ? (
              <CheckCircle2 className="h-6 w-6 text-primary-500 bg-white dark:bg-gray-950 rounded-full" />
            ) : (
              <Circle className="h-6 w-6 text-gray-300 dark:text-gray-700 bg-white dark:bg-gray-950 rounded-full" />
            )}
          </div>

          <div className="flex-1 glass-card p-4 rounded-xl border-l-4 border-l-primary-500 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center justify-between mb-1">
              <h4 className="font-bold text-lg">{station.name}</h4>
              <p className="text-sm font-mono flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {station.time}
              </p>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-widest">Platform {station.platform}</p>
              <p className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                station.status === 'Departed' ? 'bg-green-100 text-green-700' : 
                station.status === 'Arrived' ? 'bg-primary-100 text-primary-700' : 
                'bg-gray-100 text-gray-700'
              }`}>
                {station.status}
              </p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default Timeline;
