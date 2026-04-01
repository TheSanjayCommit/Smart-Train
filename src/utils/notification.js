export const requestNotificationPermission = async () => {
  if (!('Notification' in window)) {
    console.warn('This browser does not support desktop notifications');
    return false;
  }

  if (Notification.permission === 'granted') {
    return true;
  }

  if (Notification.permission !== 'denied') {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }

  return false;
};

export const sendNotification = (title, body) => {
  if (Notification.permission === 'granted') {
    new Notification(title, {
      body,
      icon: '/vite.svg', // Use default vite icon
    });
  }
};

export const scheduleAlert = (train, minutesBefore, callback) => {
  // Simple check: if current ETA is exactly X minutes, trigger callback
  // In a real app, we'd use a background worker or precise timers
  // Here we'll call this in the heartbeat loop of the component
  return (currentEta) => {
    if (currentEta === minutesBefore) {
      callback();
    }
  };
};
