import { format, differenceInMinutes, parse, addMinutes } from 'date-fns';

/**
 * Calculates the current status of a train based on real time vs schedule.
 * Since this is a simulation, we use the current system time as the reference.
 */
export const getTrainStatus = (train) => {
  const now = new Date();
  const currentTimeStr = format(now, 'HH:mm');
  
  // For demo purposes, we can toggle a "simulation mode" where we force a specific time
  // But let's stick to real-time for now.
  
  const departureDate = parse(train.departureTime, 'HH:mm', now);
  const arrivalDate = parse(train.arrivalTime, 'HH:mm', now);
  
  // Handle overnight trains
  let finalArrivalDate = arrivalDate;
  if (arrivalDate < departureDate) {
    finalArrivalDate = addMinutes(arrivalDate, 24 * 60);
  }

  const delayInMinutes = train.delay || 0;
  const delayedDeparture = addMinutes(departureDate, delayInMinutes);
  const delayedArrival = addMinutes(finalArrivalDate, delayInMinutes);

  if (now < delayedDeparture) {
    const minutesToDep = differenceInMinutes(delayedDeparture, now);
    return {
      status: 'Yet to Depart',
      badge: 'On Time',
      color: 'bg-blue-500',
      eta: `${minutesToDep}m to departure`,
      countdown: minutesToDep
    };
  } else if (now > delayedArrival) {
    return {
      status: 'Arrived',
      badge: 'Completed',
      color: 'bg-green-500',
      eta: 'Completed',
      countdown: 0
    };
  } else {
    const minutesToArr = differenceInMinutes(delayedArrival, now);
    return {
      status: 'Running',
      badge: delayInMinutes > 0 ? `Delayed by ${delayInMinutes}m` : 'On Time',
      color: delayInMinutes > 0 ? 'bg-amber-500' : 'bg-primary-500',
      eta: `${minutesToArr}m to arrival`,
      countdown: minutesToArr
    };
  }
};

export const formatTime = (timeStr) => {
  return timeStr; // Return as is for now, or format if needed
};
