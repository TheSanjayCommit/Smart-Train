import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Clock, MapPin, ArrowRight, Star } from 'lucide-react';
import { getTrainStatus } from '../utils/timeEngine';
import { saveFavorite, removeFavorite, getFavorites } from '../utils/auth';

const TrainCard = ({ train }) => {
  const status = getTrainStatus(train);
  const [isFavorite, setIsFavorite] = React.useState(getFavorites().includes(train.id));

  const toggleFavorite = (e) => {
    e.preventDefault();
    if (isFavorite) {
      removeFavorite(train.id);
    } else {
      saveFavorite(train.id);
    }
    setIsFavorite(!isFavorite);
  };

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <Link to={`/train/${train.id}`}>
        <div className="glass-card hover:border-primary-500/50 transition-all duration-300 p-5 rounded-2xl">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-xl font-bold">{train.name}</h3>
              <p className="text-sm text-gray-500 font-mono">#{train.number}</p>
            </div>
            <button onClick={toggleFavorite} className="p-2 transition-colors">
              <Star className={`h-5 w-5 ${isFavorite ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'}`} />
            </button>
          </div>

          <div className="flex items-center justify-between mb-6">
            <div className="text-center">
              <p className="text-2xl font-bold">{train.departureTime}</p>
              <p className="text-xs text-gray-500 font-medium uppercase">{train.source.split(' (')[1].replace(')', '')}</p>
            </div>
            <div className="flex flex-col items-center flex-1 px-4">
              <div className="w-full relative h-[2px] bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                <ArrowRight className="h-4 w-4 text-primary-500 absolute" />
              </div>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">{train.arrivalTime}</p>
              <p className="text-xs text-gray-500 font-medium uppercase">{train.destination.split(' (')[1].replace(')', '')}</p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800">
            <div className={`px-3 py-1 rounded-full text-xs font-bold text-white ${status.color}`}>
              {status.badge}
            </div>
            <div className="flex items-center gap-1.5 text-sm font-medium text-gray-600 dark:text-gray-400">
              <Clock className="h-4 w-4" />
              {status.eta}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default TrainCard;
