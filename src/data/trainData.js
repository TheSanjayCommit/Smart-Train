export const trains = [
  {
    id: '12345',
    name: 'Rajdhani Express',
    number: '12345',
    source: 'New Delhi (NDLS)',
    destination: 'Mumbai Central (MMCT)',
    departureTime: '16:30',
    arrivalTime: '08:15',
    platform: '3',
    delay: 5, // minutes
    stations: [
      { name: 'New Delhi (NDLS)', time: '16:30', platform: '1', status: 'Departed' },
      { name: 'Kota Jn (KOTA)', time: '21:05', platform: '2', status: 'Arrived' },
      { name: 'Ratlam Jn (RTM)', time: '00:45', platform: '4', status: 'Upcoming' },
      { name: 'Vadodara Jn (BRC)', time: '04:10', platform: '1', status: 'Upcoming' },
      { name: 'Mumbai Central (MMCT)', time: '08:15', platform: '3', status: 'Upcoming' },
    ]
  },
  {
    id: '22436',
    name: 'Vande Bharat Express',
    number: '22436',
    source: 'New Delhi (NDLS)',
    destination: 'Varanasi (BSB)',
    departureTime: '06:00',
    arrivalTime: '14:00',
    platform: '16',
    delay: 0,
    stations: [
      { name: 'New Delhi (NDLS)', time: '06:00', platform: '16', status: 'Departed' },
      { name: 'Kanpur Central (CNB)', time: '10:10', platform: '9', status: 'Upcoming' },
      { name: 'Allahabad Jn (PRG)', time: '12:20', platform: '6', status: 'Upcoming' },
      { name: 'Varanasi (BSB)', time: '14:00', platform: '1', status: 'Upcoming' },
    ]
  },
  {
    id: '12951',
    name: 'August Kranti Tejas',
    number: '12951',
    source: 'Mumbai Central (MMCT)',
    destination: 'New Delhi (NDLS)',
    departureTime: '17:15',
    arrivalTime: '08:32',
    platform: '1',
    delay: 15,
    stations: [
      { name: 'Mumbai Central (MMCT)', time: '17:15', platform: '1', status: 'Arriving' },
      { name: 'Borivali (BVI)', time: '17:45', platform: '6', status: 'Upcoming' },
      { name: 'Surat (ST)', time: '19:50', platform: '2', status: 'Upcoming' },
      { name: 'New Delhi (NDLS)', time: '08:32', platform: '3', status: 'Upcoming' },
    ]
  }
];

export const stations = [
  'New Delhi (NDLS)',
  'Mumbai Central (MMCT)',
  'Varanasi (BSB)',
  'Kanpur Central (CNB)',
  'Surat (ST)',
  'Kota Jn (KOTA)',
];
