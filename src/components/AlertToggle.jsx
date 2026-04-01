import React, { useState, useEffect } from 'react';
import { Bell, BellOff } from 'lucide-react';
import { requestNotificationPermission, sendNotification } from '../utils/notification';

const AlertToggle = ({ enabled, onChange }) => {
  const handleToggle = async () => {
    if (!enabled) {
      const granted = await requestNotificationPermission();
      if (granted) {
        onChange(true);
        sendNotification('Alerts Enabled', 'You will now receive notifications for this train.');
      }
    } else {
      onChange(false);
    }
  };

  return (
    <button 
      onClick={handleToggle}
      className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
        enabled 
          ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border border-green-200' 
          : 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400 border border-gray-200'
      }`}
    >
      {enabled ? <Bell className="h-4 w-4" /> : <BellOff className="h-4 w-4" />}
      <span className="text-sm font-bold uppercase tracking-tight">
        {enabled ? 'Alerts On' : 'Enable Alerts'}
      </span>
      <div className={`w-8 h-4 rounded-full relative transition-colors ${enabled ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'}`}>
        <div className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-transform ${enabled ? 'translate-x-4.5' : 'translate-x-0.5'}`}></div>
      </div>
    </button>
  );
};

export default AlertToggle;
